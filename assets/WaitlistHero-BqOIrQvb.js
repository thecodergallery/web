var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './WaitlistHero.css';

export interface WaitlistJoinResult {
  /** The visitor's place in line, from your backend. */
  position: number;
}

export type WaitlistStatus = 'idle' | 'loading' | 'error' | 'success';

/**
 * WaitlistHero — a full hero whose join form is printed on an admission
 * ticket blank. When the join succeeds the number prints into the blank and
 * the stub tears away. The number always comes from onJoin or the position
 * prop, never from the component.
 */
export interface WaitlistHeroProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Short promises listed under the text. */
  points?: string[];
  /** Visible label of the email field. */
  label?: string;
  placeholder?: string;
  buttonLabel?: string;
  loadingLabel?: string;
  retryLabel?: string;
  /** Quiet line under the field. */
  note?: string;
  invalidText?: string;
  errorText?: string;
  /** Called with the trimmed email. Resolve with { position } to print it; throw to show the error state. */
  onJoin?: (email: string) => Promise<WaitlistJoinResult | void> | WaitlistJoinResult | void;
  /** Controlled state. Omit to let the component manage it. */
  status?: WaitlistStatus;
  /** Controlled place in line, shown on the ticket. */
  position?: number;
  /** Email shown on the ticket when status is controlled. */
  email?: string;
  /** Only without onJoin: the sample number the demo prints (labelled as a sample). */
  samplePosition?: number;
  /** Only without onJoin: make the demo join succeed or fail. */
  sampleResult?: 'success' | 'error';
  ticketTitle?: string;
  ticketText?: string;
  /** Ticket text when no position came back. */
  noNumberText?: string;
  stubLabel?: string;
  /** Locale for the number, e.g. 'de-DE'. Fixed so server and browser agree. */
  locale?: string;
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
}

const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export default function WaitlistHero({
  eyebrow = 'Sample waitlist',
  title = 'Get in before the doors open.',
  text = 'Leave your email and we will hold your place in line. One message when it is your turn, nothing in between.',
  points = ['One email when your turn comes', 'No card needed to join', 'Leave the list with one click'],
  label = 'Email address',
  placeholder = 'you@example.com',
  buttonLabel = 'Join the waitlist',
  loadingLabel = 'Saving your place…',
  retryLabel = 'Try again',
  note = 'We only use it to tell you when you are in.',
  invalidText = 'Enter an email address like name@example.com.',
  errorText = 'We could not save your place. Check your connection and try again.',
  onJoin,
  status,
  position,
  email,
  samplePosition = 1284,
  sampleResult = 'success',
  ticketTitle = 'Early access',
  ticketText = 'Keep this number. We will email you when it comes up.',
  noNumberText = 'Your number will arrive by email.',
  stubLabel = 'Admit one',
  locale = 'en-US',
  height,
  theme = 'dark',
  accent = '#C9D3DF',
  decoration = 'default',
  className = '',
}: WaitlistHeroProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const fieldId = uid + '-email';
  const msgId = uid + '-msg';
  const [value, setValue] = useState('');
  const [local, setLocal] = useState<WaitlistStatus>('idle');
  const [localPos, setLocalPos] = useState<number | undefined>(undefined);
  const [joined, setJoined] = useState('');
  const [sample, setSample] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [announce, setAnnounce] = useState('');
  const busy = useRef(false);
  const mounted = useRef(false);
  const timer = useRef(0);
  const focusAfter = useRef<'ticket' | 'field' | null>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const ticketHeadRef = useRef<HTMLHeadingElement>(null);

  const state: WaitlistStatus = status ?? local;
  const controlled = status !== undefined;
  const rawPos = position ?? localPos;
  const shownPos = rawPos !== undefined && Number.isFinite(rawPos) ? Math.max(0, Math.round(rawPos)) : undefined;
  const isSample = sample && position === undefined;
  const shownEmail = email ?? joined;
  const done = state === 'success';
  const loading = state === 'loading';

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // Move focus to what replaced the control the visitor used, so it is never lost.
  useEffect(() => {
    if (focusAfter.current === 'ticket' && done) ticketHeadRef.current?.focus();
    if (focusAfter.current === 'field' && !done) fieldRef.current?.focus();
    focusAfter.current = null;
  });

  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);

  const sampleJoin = () =>
    new Promise<WaitlistJoinResult>((resolve, reject) => {
      timer.current = window.setTimeout(() => {
        if (sampleResult === 'error') reject(new Error('Sample error'));
        else resolve({ position: samplePosition });
      }, 1100);
    });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current || loading || done) return;
    const addr = value.trim();
    if (!EMAIL.test(addr)) {
      setInvalid(true);
      fieldRef.current?.focus();
      say(invalidText);
      return;
    }
    setInvalid(false);
    busy.current = true;
    setLocal('loading');
    say(loadingLabel);
    try {
      const res = onJoin ? await onJoin(addr) : await sampleJoin();
      if (!mounted.current) return;
      const n = res && typeof res.position === 'number' && Number.isFinite(res.position) ? res.position : undefined;
      setLocalPos(n);
      setSample(!onJoin);
      setJoined(addr);
      setLocal('success');
      focusAfter.current = 'ticket';
      say(n !== undefined ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.' : 'You are on the list. ' + noNumberText);
    } catch {
      if (!mounted.current) return;
      setLocal('error');
      say(errorText);
    } finally {
      busy.current = false;
    }
  };

  const reset = () => {
    setLocal('idle');
    setLocalPos(undefined);
    setSample(false);
    setValue('');
    focusAfter.current = 'field';
    say('Ready for another email.');
  };

  const message = invalid ? invalidText : state === 'error' ? errorText : note;
  const problem = invalid || state === 'error';
  const vars = { '--wl-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section className={'cg-wl ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      <div className="cg-wl__glow" aria-hidden="true" />
      <div className="cg-wl__inner">
        <div className="cg-wl__grid">
          <div className="cg-wl__copy">
            {eyebrow && <p className="cg-wl__eyebrow">{eyebrow}</p>}
            <h1 id={titleId} className="cg-wl__title">
              {title}
            </h1>
            {text && <p className="cg-wl__text">{text}</p>}
            {points.length > 0 && (
              <ul className="cg-wl__points">
                {points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="cg-wl__holder">
            <div className="cg-wl__ticket" data-state={state}>
              <div className="cg-wl__main">
                <div className="cg-wl__faces">
                  <form className="cg-wl__face cg-wl__face--form" onSubmit={submit} noValidate aria-busy={loading} inert={done}>
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>
                    <p className="cg-wl__no" aria-hidden="true">
                      <span className="cg-wl__no-mark">No.</span>
                      <span className="cg-wl__blank" />
                    </p>
                    <label htmlFor={fieldId} className="cg-wl__label">
                      {label}
                    </label>
                    <div className="cg-wl__row">
                      <input
                        ref={fieldRef}
                        id={fieldId}
                        name="email"
                        type="email"
                        className="cg-wl__input"
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        placeholder={placeholder}
                        value={value}
                        readOnly={loading}
                        aria-invalid={invalid || undefined}
                        aria-describedby={msgId}
                        onChange={(e) => {
                          setValue(e.target.value);
                          if (invalid) setInvalid(false);
                          if (local === 'error') setLocal('idle');
                        }}
                      />
                      <button type="submit" className="cg-wl__button" aria-disabled={loading || undefined} data-busy={loading || undefined}>
                        <span className="cg-wl__spin" aria-hidden="true" />
                        <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>
                      </button>
                    </div>
                    <p id={msgId} className="cg-wl__msg" data-problem={problem || undefined}>
                      {problem && (
                        <span className="cg-wl__bang" aria-hidden="true">
                          !
                        </span>
                      )}
                      <span>{message}</span>
                    </p>
                  </form>

                  <div className="cg-wl__face cg-wl__face--done" inert={!done}>
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>
                    <h2 ref={ticketHeadRef} tabIndex={-1} className="cg-wl__done-title">
                      {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}
                    </h2>
                    {shownPos !== undefined && (
                      <p className="cg-wl__no cg-wl__no--big">
                        <span className="cg-wl__no-mark">No.</span>
                        <span className="cg-wl__digits">{format(shownPos)}</span>
                      </p>
                    )}
                    {shownEmail && (
                      <p className="cg-wl__for">
                        Reserved for <strong>{shownEmail}</strong>
                      </p>
                    )}
                    <p className="cg-wl__ticket-text">{shownPos !== undefined ? ticketText : noNumberText}</p>
                    {(isSample || !controlled) && (
                      <div className="cg-wl__after">
                        {isSample && <span className="cg-wl__sample">Sample number</span>}
                        {!controlled && (
                          <button type="button" className="cg-wl__again" onClick={reset}>
                            Use a different email
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <span className="cg-wl__progress" aria-hidden="true" />
              </div>
              <div className="cg-wl__stub" aria-hidden="true">
                <span className="cg-wl__stub-label">{stubLabel}</span>
                <span className="cg-wl__stub-mark" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="cg-wl__sr" role="status" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
`;export{e as default};