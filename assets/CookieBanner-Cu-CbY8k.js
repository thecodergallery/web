var e=`import { useRef, useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react';
import './CookieBanner.css';

export interface CookieCategory {
  key: string;
  label: string;
  text?: string;
  /** Always on and can't be switched off, such as cookies the site needs to work. */
  required?: boolean;
}

export type Consent = Record<string, boolean>;

/**
 * CookieBanner — a cookie consent bar. It slides up after a moment with
 * Accept, Reject and Preferences; Preferences opens switches for each kind
 * of cookie. The choice is remembered, and a small cookie button lets people
 * change their mind later. Works as a wide bar or a corner card. Dark or
 * light theme, flat colours. Zero dependencies.
 */
export interface CookieBannerProps {
  title?: string;
  text?: string;
  policyLabel?: string;
  policyHref?: string;
  acceptLabel?: string;
  rejectLabel?: string;
  settingsLabel?: string;
  saveLabel?: string;
  /** The kinds of cookies: { key, label, text?, required? }. */
  categories?: CookieCategory[];
  /** 'bar' spans the bottom of the screen; 'card' sits in the bottom-left corner. */
  layout?: 'bar' | 'card';
  /** Pins it to the screen. Turn off to place it inside a positioned box. */
  fixed?: boolean;
  /** Milliseconds before it slides up. */
  delay?: number;
  /** localStorage key for the choice. Empty forgets the choice on reload. */
  storageKey?: string;
  /** Shows a small cookie button after a choice, to change it later. */
  reopenButton?: boolean;
  /** Gets the choice, such as { necessary: true, analytics: false }. */
  onConsent?: (consent: Consent) => void;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the main button and switches. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const COOKIE = 'M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.5-3A3 3 0 0 1 14 5.5 3 3 0 0 1 12 3z M8.5 10.5v.01 M11 15v.01 M15.5 14.5v.01 M7.5 15.5v.01';

export default function CookieBanner({
  title = 'We use cookies',
  text = 'Some keep this site working. Others help us see what people use, so we can make it better. You choose which ones we use.',
  policyLabel = 'Cookie policy',
  policyHref = '/cookies',
  acceptLabel = 'Accept all',
  rejectLabel = 'Reject',
  settingsLabel = 'Preferences',
  saveLabel = 'Save choices',
  categories = [
    { key: 'necessary', label: 'Needed to run the site', text: 'Signing in, security and remembering this choice.', required: true },
    { key: 'analytics', label: 'Analytics', text: 'Counting visits so we can see which pages help.' },
    { key: 'marketing', label: 'Marketing', text: 'Showing you relevant ads on other sites.' },
    { key: 'preferences', label: 'Preferences', text: 'Remembering things like your language.' },
  ],
  layout = 'bar', // 'bar' | 'card'
  fixed = true,
  delay = 600,
  storageKey = 'cookie-consent',
  reopenButton = true,
  onConsent,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: CookieBannerProps) {
  const id = useId();
  const [state, setState] = useState<'wait' | 'in' | 'out' | 'done'>('wait');
  const [prefs, setPrefs] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const answered = useRef(false);
  // Keyboard position: into the banner when it is reopened, back to the cookie button when it closes.
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current || (state !== 'in' && state !== 'done')) return;
    follow.current = false;
    boxRef.current?.querySelector<HTMLElement>(state === 'in' ? '[role="dialog"] button' : ':scope > button')?.focus({ preventScroll: true });
  }, [state]);
  const [choice, setChoice] = useState<Consent>(() => Object.fromEntries(categories.map((c) => [c.key, !!c.required])));

  useEffect(() => {
    let saved: Consent | null = null;
    try {
      if (storageKey) saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    } catch {
      saved = null;
    }
    if (saved) {
      answered.current = true;
      const frame = requestAnimationFrame(() => {
        setChoice((c) => ({ ...c, ...saved }));
        setState('done');
      });
      return () => cancelAnimationFrame(frame);
    }
    const t = setTimeout(() => setState('in'), delay);
    return () => clearTimeout(t);
  }, [storageKey, delay]);

  const decide = (consent: Consent) => {
    setChoice(consent);
    try {
      if (storageKey) localStorage.setItem(storageKey, JSON.stringify(consent));
    } catch {
      /* storage may be blocked; the choice still counts for this visit */
    }
    answered.current = true;
    onConsent?.(consent);
    leave();
  };

  const leave = () => {
    follow.current = !!boxRef.current?.contains(document.activeElement);
    setState('out');
    setTimeout(() => {
      setState('done');
      setPrefs(false);
    }, 380);
  };

  // Escape folds the switches first. It never saves a choice, so nothing optional is switched on by it.
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || state !== 'in') return;
    e.stopPropagation();
    if (prefs && !answered.current) {
      boxRef.current?.querySelector<HTMLElement>('[aria-expanded]')?.focus();
      setPrefs(false);
    } else leave();
  };

  const all = (on: boolean) => Object.fromEntries(categories.map((c) => [c.key, on || !!c.required]));

  return (
    <div ref={boxRef} id={anchor} data-mech="cookie-banner"
      className={\`cookie-banner \${className}\`}
      data-theme={theme}
      data-layout={layout}
      data-fixed={fixed || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ck-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      {(state === 'in' || state === 'out') && (
        <div data-m="pane" className="cookie-banner__panel" role="dialog" onKeyDown={onKey} aria-labelledby={\`\${id}-t\`} aria-describedby={\`\${id}-d\`} data-state={state}>
          <div className="cookie-banner__main">
            <svg className="cookie-banner__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={COOKIE} />
            </svg>
            <div className="cookie-banner__copy">
              <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} id={\`\${id}-t\`} className="cookie-banner__title">
                {title}
              </p>
              <p id={\`\${id}-d\`} className="cookie-banner__text">
                {text}{' '}
                {policyLabel && (
                  <a className="cookie-banner__link" href={policyHref}>
                    {policyLabel}
                  </a>
                )}
              </p>
            </div>
            <div className="cookie-banner__buttons">
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="cookie-banner__ghost" aria-expanded={prefs} aria-controls={\`\${id}-p\`} onClick={() => setPrefs((p) => !p)}>
                {settingsLabel}
              </button>
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="cookie-banner__ghost" onClick={() => decide(all(false))}>
                {rejectLabel}
              </button>
              <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="cookie-banner__accept" onClick={() => decide(all(true))}>
                {acceptLabel}
              </button>
            </div>
          </div>

          <div id={\`\${id}-p\`} className="cookie-banner__prefs" data-open={prefs || undefined}>
            <div className="cookie-banner__prefs-inner">
              <ul className="cookie-banner__list">
                {categories.map((c) => (
                  <li key={c.key} className="cookie-banner__row">
                    <div>
                      <p className="cookie-banner__row-label">{c.label}</p>
                      {c.text && <p className="cookie-banner__row-text">{c.text}</p>}
                    </div>
                    <button data-m="lever" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                      type="button"
                      role="switch"
                      className="cookie-banner__switch"
                      aria-checked={!!choice[c.key]}
                      aria-label={c.label}
                      disabled={c.required}
                      tabIndex={prefs ? 0 : -1}
                      data-on={choice[c.key] || undefined}
                      onClick={() => setChoice((x) => ({ ...x, [c.key]: !x[c.key] }))}
                    >
                      <span data-m="knob" className="cookie-banner__knob" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="cookie-banner__save-row">
                <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="cookie-banner__accept" tabIndex={prefs ? 0 : -1} onClick={() => decide(choice)}>
                  {saveLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {state === 'done' && reopenButton && (
        <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="cookie-banner__reopen" aria-label="Cookie settings" title="Cookie settings" onClick={() => { follow.current = true; setState('in'); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={COOKIE} />
          </svg>
        </button>
      )}
    </div>
  );
}
`;export{e as default};