var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';
import './PromptHero.css';

export interface PromptSuggestion {
  /** Typed into the box by the demo, and put there when the chip is clicked. */
  prompt: string;
  /** Short chip text. Defaults to the prompt. */
  label?: string;
  /** Sample reply shown in the preview panel. Written in advance, not generated. */
  reply?: string;
}

/**
 * PromptHero — a full hero with a big headline and an AI-style prompt box.
 * While nobody is using it, sample prompts type themselves in one character
 * at a time and a sample reply answers below, joined by a crimson elbow line.
 * The demo stops for good the moment the visitor focuses the box.
 */
export interface PromptHeroProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Visible label of the prompt box. */
  label?: string;
  placeholder?: string;
  submitLabel?: string;
  /** Sample prompts with their sample replies. The built-in ones are sample data. */
  suggestions?: PromptSuggestion[];
  /** How many suggestions show as chips (the demo cycles through all of them). */
  chipCount?: number;
  chipsLabel?: string;
  /** Badge on the preview panel. */
  previewLabel?: string;
  previewNote?: string;
  /** Type the suggestions in by themselves while the box is idle. */
  autoType?: boolean;
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Called with the trimmed prompt when the visitor sends it. */
  onSubmit?: (prompt: string) => void;
  /** Line under the sent prompt. Defaults to a note that depends on onSubmit. */
  sentText?: string;
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample prompts and replies: written in advance to show the idea. Replace them. */
const SAMPLE_SUGGESTIONS: PromptSuggestion[] = [
  {
    prompt: 'Draft a friendly reminder for an unpaid invoice',
    label: 'Invoice reminder',
    reply: 'Hi Sam, a quick nudge on invoice 1042, which was due last Friday. If it is already on its way, thank you and please ignore this. If something is holding it up, tell me and we will sort it out together.',
  },
  {
    prompt: 'Turn these meeting notes into three action items',
    label: 'Meeting notes',
    reply: '1. Mira sends the revised quote by Thursday. 2. Joel books the venue walkthrough. 3. Everyone reads the brand draft before the Monday call.',
  },
  {
    prompt: 'Explain what a CDN does in one sentence',
    label: 'Explain a CDN',
    reply: 'A CDN keeps copies of your site on servers around the world, so every visitor loads it from one nearby and pages open faster.',
  },
  {
    prompt: 'Suggest three names for a neighbourhood bakery',
    label: 'Name a bakery',
    reply: 'Second Rise, Crumb & Corner, The Morning Loaf. Check your local business register before you fall for one.',
  },
];

const MOTION = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(MOTION).matches;
const watchMotion = (update: () => void) => {
  const media = window.matchMedia(MOTION);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
};

const HOLD = 2600;

export default function PromptHero({
  eyebrow = 'Sample AI assistant',
  title = 'Ask for the thing you actually need.',
  text = 'Describe a task in your own words and get a first draft back in seconds. Start typing, or pick one of the examples.',
  label = 'Your prompt',
  placeholder = 'Describe what you need…',
  submitLabel = 'Send',
  suggestions = SAMPLE_SUGGESTIONS,
  chipCount = 4,
  chipsLabel = 'Try an example',
  previewLabel = 'Sample reply',
  previewNote = 'Written in advance to show the idea, not generated.',
  autoType = true,
  typeSpeed = 38,
  onSubmit,
  sentText,
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: PromptHeroProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const fieldId = uid + '-field';
  const hintId = uid + '-hint';
  const list = useMemo(() => suggestions.filter((s) => s.prompt.trim() !== ''), [suggestions]);
  const chips = list.slice(0, Math.max(0, chipCount));
  const first = list[0];
  const canAnimate = autoType && list.length > 1;

  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [value, setValue] = useState('');
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [empty, setEmpty] = useState(false);
  const [announce, setAnnounce] = useState('');

  const rootRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
  const repliesRef = useRef<HTMLDivElement>(null);
  const caretToEnd = useRef(false);
  const pendingReply = useRef<number | null>(null);
  const answered = useRef(0);
  const kick = useRef<() => void>(() => {});
  const opts = useRef({ paused, stopped, reduced, speed: typeSpeed });

  useEffect(() => {
    opts.current = { paused, stopped, reduced, speed: Math.max(10, typeSpeed) };
    kick.current();
  });

  // Shows reply k in the preview stack. All replies share one grid cell, so the panel never changes height.
  const showReply = (k: number) => {
    const box = repliesRef.current;
    if (!box) return;
    for (const el of Array.from(box.children)) {
      if (!(el instanceof HTMLElement) || el.dataset['k'] === undefined) continue;
      if (el.dataset['k'] === String(k)) el.dataset['on'] = '';
      else delete el.dataset['on'];
    }
    box.dataset['phase'] = 'answer';
  };

  // After a chip: caret after the placed text, and its reply in the panel (the panel may have just come back).
  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (caretToEnd.current && field) {
      caretToEnd.current = false;
      field.setSelectionRange(field.value.length, field.value.length);
    }
    if (pendingReply.current !== null && repliesRef.current) {
      showReply(pendingReply.current);
      pendingReply.current = null;
    }
  });

  // The demo: type, answer, hold, erase, next. Timers run only on screen, with the tab visible, not paused.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !canAnimate) return undefined;
    let timer = 0;
    let onScreen = false;
    let i = 0;
    let pos = list[0]?.prompt.length ?? 0;
    let phase: 'type' | 'hold' | 'erase' = 'hold';

    const write = () => {
      const ghost = ghostRef.current;
      if (ghost) ghost.textContent = (list[i]?.prompt ?? '').slice(0, pos);
    };
    const setPhase = (p: string) => {
      const box = repliesRef.current;
      if (box) box.dataset['phase'] = p;
    };
    const running = () => {
      const o = opts.current;
      return onScreen && !document.hidden && !o.paused && !o.stopped && !o.reduced;
    };
    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
    };
    const step = () => {
      timer = 0;
      if (!running()) return;
      const prompt = list[i]?.prompt ?? '';
      const speed = opts.current.speed;
      let wait = speed;
      if (phase === 'type') {
        pos = Math.min(prompt.length, pos + 1);
        write();
        if (pos >= prompt.length) {
          answered.current = i;
          showReply(i);
          phase = 'hold';
          wait = HOLD;
        } else {
          const ch = prompt[pos - 1] ?? '';
          wait = ch === ' ' ? speed * 1.7 : /[.,;:!?]/.test(ch) ? speed * 5 : speed;
        }
      } else if (phase === 'hold') {
        phase = 'erase';
        setPhase('clear');
        wait = 240;
      } else {
        pos = Math.max(0, pos - Math.ceil(prompt.length / 16));
        write();
        if (pos === 0) {
          i = (i + 1) % list.length;
          phase = 'type';
          setPhase('thinking');
          wait = 420;
        } else wait = 24;
      }
      timer = window.setTimeout(step, wait);
    };
    const sync = () => {
      const o = opts.current;
      if (o.stopped) {
        stop();
        showReply(answered.current);
        return;
      }
      if (o.reduced) {
        // Reduced motion: the first suggestion, fully typed, and its reply. Nothing moves.
        stop();
        i = 0;
        pos = list[0]?.prompt.length ?? 0;
        phase = 'hold';
        answered.current = 0;
        write();
        showReply(0);
        return;
      }
      if (running()) {
        if (!timer) timer = window.setTimeout(step, phase === 'hold' ? HOLD : 80);
      } else stop();
    };
    kick.current = sync;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) onScreen = e.isIntersecting;
      sync();
    });
    // Start from a clean first suggestion (also after the list changes).
    if (!opts.current.stopped) {
      write();
      showReply(0);
    }
    io.observe(root);
    document.addEventListener('visibilitychange', sync);
    // A value the browser restored counts as the visitor's own text.
    if (fieldRef.current?.value) {
      opts.current.stopped = true;
      setStopped(true);
    }
    sync();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      kick.current = () => {};
    };
  }, [list, canAnimate]);

  const takeOver = () => {
    if (opts.current.stopped) return;
    opts.current.stopped = true;
    setStopped(true);
    kick.current();
  };

  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));

  const pick = (k: number) => {
    const s = list[k];
    if (!s) return;
    takeOver();
    setValue(s.prompt);
    setSent(null);
    setEmpty(false);
    answered.current = k;
    pendingReply.current = k;
    showReply(k);
    caretToEnd.current = true;
    fieldRef.current?.focus();
    say('Example added to the prompt box.');
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const prompt = value.trim();
    takeOver();
    if (!prompt) {
      setEmpty(true);
      fieldRef.current?.focus();
      say('Type a prompt first.');
      return;
    }
    onSubmit?.(prompt);
    setSent(prompt);
    setValue('');
    setEmpty(false);
    say('Prompt sent.');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    e.currentTarget.form?.requestSubmit();
  };

  const ghost = !stopped && first !== undefined;
  const live = canAnimate && !stopped && !reduced;
  const note = sentText ?? (onSubmit ? 'Sent. Your app takes it from here.' : 'Sample mode: nothing was sent anywhere. Pass onSubmit to handle prompts.');
  const vars = { '--ph-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section id={id} data-mech="prompt-hero" ref={rootRef} className={'cg-ph ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <div className="cg-ph__inner">
        <div className="cg-ph__grid">
          <header className="cg-ph__head">
            {eyebrow && <p className="cg-ph__eyebrow">{eyebrow}</p>}
            <h1 id={titleId} className="cg-ph__title">
              {title}
              <span className="cg-ph__caret" aria-hidden="true" />
            </h1>
            {text && <p className="cg-ph__text">{text}</p>}
          </header>

          <form data-m="pane" className="cg-ph__form" onSubmit={submit}>
            <div className="cg-ph__bar">
              <label htmlFor={fieldId} className="cg-ph__label">
                {label}
              </label>
              {live ? (
                <button data-m="key" type="button" className="cg-ph__pause" data-paused={paused || undefined} onClick={() => setPaused((p) => !p)}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    {paused ? <path d="M4 2.5v11l9-5.5z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}
                  </svg>
                  <span>{paused ? 'Resume typing' : 'Pause typing'}</span>
                </button>
              ) : (
                <span className="cg-ph__state">{stopped ? 'Your turn' : ghost ? 'Example' : ''}</span>
              )}
            </div>
            <div data-m="well" className="cg-ph__field" data-ghost={ghost || undefined}>
              <textarea
                ref={fieldRef}
                id={fieldId}
                name="prompt"
                className="cg-ph__input"
                rows={3}
                placeholder={placeholder}
                value={value}
                aria-describedby={hintId}
                aria-invalid={empty || undefined}
                onFocus={takeOver}
                onPointerDown={takeOver}
                onChange={(e) => {
                  takeOver();
                  setValue(e.target.value);
                  if (empty) setEmpty(false);
                }}
                onKeyDown={onKeyDown}
              />
              {ghost && first !== undefined && (
                <div className="cg-ph__ghost" aria-hidden="true">
                  <span ref={ghostRef}>{first.prompt}</span>
                  <span className="cg-ph__cursor" />
                </div>
              )}
            </div>
            <div className="cg-ph__foot">
              <p id={hintId} className="cg-ph__hint" data-error={empty || undefined}>
                {empty ? 'Type a prompt first.' : 'Enter to send, Shift + Enter for a new line.'}
              </p>
              <button data-m="main" type="submit" className="cg-ph__send">
                <span>{submitLabel}</span>
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 16V4M5 9l5-5 5 5" />
                </svg>
              </button>
            </div>
          </form>

          {chips.length > 0 && (
            <div className="cg-ph__chips" role="group" aria-labelledby={uid + '-chips'}>
              <p id={uid + '-chips'} className="cg-ph__chips-title">
                {chipsLabel}
              </p>
              <ul className="cg-ph__chip-list">
                {chips.map((s, k) => (
                  <li key={k}>
                    <button data-m="key" type="button" className="cg-ph__chip" onClick={() => pick(k)}>
                      <span data-m="cap" className="cg-ph__num" aria-hidden="true">
                        {String(k + 1).padStart(2, '0')}
                      </span>
                      <span className="cg-ph__chip-text">{s.label ?? s.prompt}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <figure data-m="pane" className="cg-ph__preview" aria-labelledby={uid + '-cap'}>
            <figcaption id={uid + '-cap'} className="cg-ph__cap">
              <span data-m="tag" className="cg-ph__badge">{sent !== null ? 'Sent' : previewLabel}</span>
              <span className="cg-ph__note">{sent !== null ? note : previewNote}</span>
            </figcaption>
            {sent !== null ? (
              <div className="cg-ph__sent">
                <p className="cg-ph__ask">You asked</p>
                <p className="cg-ph__reply-text">{sent}</p>
              </div>
            ) : first === undefined ? (
              <p className="cg-ph__reply-text cg-ph__empty">Replies show up here once you ask something.</p>
            ) : (
              <div ref={repliesRef} className="cg-ph__replies">
                {list.map((s, k) => (
                  <div data-m="hatch" key={k} className="cg-ph__reply" data-k={k} data-on={k === 0 ? '' : undefined}>
                    <p className="cg-ph__ask">
                      <span className="cg-ph__sr">Prompt: </span>
                      {s.prompt}
                    </p>
                    <p className="cg-ph__reply-text">{s.reply ?? 'No sample reply was written for this prompt.'}</p>
                  </div>
                ))}
                <p className="cg-ph__thinking" aria-hidden="true">
                  <span className="cg-ph__dots" />
                  Writing a sample reply
                </p>
              </div>
            )}
          </figure>
        </div>
      </div>
      <p className="cg-ph__sr" role="status" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
`;export{e as default};