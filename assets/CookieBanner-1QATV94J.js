var e=`import { useRef, useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='cookie-banner'] {
  --m-a: var(--ck-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='cookie-banner'][data-theme='light'] {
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
/* Lever: a square block thrown across a slot. */
[data-mech] [data-m~='lever'] {
  border-radius: 8px;
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.35);
}
[data-mech] [data-m~='knob'] {
  border-radius: 5px;
  box-shadow: 0 2px 0 rgb(0 0 0 / 0.4);
  transition: transform 0.28s var(--m-snap), translate 0.28s var(--m-snap), left 0.28s var(--m-snap), background-color 0.2s;
}
[data-mech='cookie-banner'] [data-m~='hatchx'] {
  transform-origin: top;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-cookie-banner]{--ck-bg:var(--cg-bg, #0b0b0c);--ck-fg:var(--cg-fg, #f4f4f5);--ck-muted:var(--cg-muted, #a3a3ab);--ck-line:var(--cg-border, #2f2f35);--ck-soft:rgba(244, 244, 245,0.07);--ck-off:rgba(244, 244, 245,0.22)}
[data-cookie-banner][data-fixed]{position:fixed}
[data-cookie-banner][data-theme='light']{--ck-bg:var(--cg-bg, #f0f0ef);--ck-fg:var(--cg-fg, #101011);--ck-muted:var(--cg-muted, #57575c);--ck-line:var(--cg-border, #d2d2d1);--ck-soft:rgba(16,16,17,0.05);--ck-off:rgba(16,16,17,0.2)}
[data-cookie-banner][data-layout='card']{align-items:flex-start}
[data-cookie-banner][data-layout='card'] [data-ck-panel]{max-width:420px;margin:0}
[data-ck-panel][data-state='out']{animation:cookie-banner-out 0.38s cubic-bezier(0.5,0,0.75,0) forwards}
@keyframes cookie-banner-in{from{opacity:0;transform:translateY(40px) scale(0.98)}to{opacity:1;transform:none}}
@keyframes cookie-banner-out{to{opacity:0;transform:translateY(40px) scale(0.98)}}
@keyframes cookie-banner-wobble{20%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}70%{transform:rotate(-5deg)}}
[data-ck-ghost],[data-ck-accept]{flex:1 1 auto;padding:11px 18px;border-radius:10px;font:inherit;font-size:14px;font-weight:600;white-space:nowrap;cursor:pointer;transition:background 0.2s,transform 0.2s}
[data-ck-ghost]:hover{background:var(--ck-soft)}
[data-ck-ghost][aria-expanded='true']{border-color:var(--ck-accent)}
[data-ck-accept]:hover{transform:translateY(-1px)}
[data-ck-ghost]:focus-visible,[data-ck-accept]:focus-visible,[data-ck-link]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}
[data-ck-prefs][data-open]{grid-template-rows:1fr}
[data-ck-switch][data-on]{background:var(--ck-accent)}
[data-ck-switch]:disabled{opacity:0.55;cursor:not-allowed}
[data-ck-switch]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}
[data-ck-switch][data-on] [data-ck-knob]{transform:translateX(18px)}
[data-ck-save-row] [data-ck-accept]{flex:0 0 auto}
[data-ck-reopen]:hover{transform:rotate(-12deg) scale(1.06)}
[data-ck-reopen]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}
[data-ck-reopen] svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@keyframes cookie-banner-pop{from{opacity:0;transform:scale(0.5)}}
@container (min-width:760px){[data-ck-main]{grid-template-columns:28px minmax(0,1fr) auto;align-items:center;padding:20px 24px}[data-ck-buttons]{grid-column:auto;flex-wrap:nowrap}[data-ck-list]{grid-template-columns:repeat(2,minmax(0,1fr));margin:0 24px}[data-ck-save-row]{padding:16px 24px 22px}[data-cookie-banner][data-layout='card'] [data-ck-main]{grid-template-columns:28px minmax(0,1fr)}[data-cookie-banner][data-layout='card'] [data-ck-buttons]{grid-column:1 / -1;flex-wrap:wrap}[data-cookie-banner][data-layout='card'] [data-ck-list]{grid-template-columns:minmax(0,1fr);margin:0 20px}}
@media (prefers-reduced-motion:reduce){[data-ck-panel],[data-ck-panel][data-state='out'],[data-ck-icon],[data-ck-reopen]{animation:none}[data-ck-prefs],[data-ck-knob]{transition:none}}
/* Key: a solid edge that presses down. */
[data-ck-accept],[data-ck-accept]:hover{border-color:transparent;background:var(--ck-accent);color:var(--cg-on-accent, oklch(from var(--ck-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));box-shadow:0 4px 0 color-mix(in oklab, var(--ck-accent), #000 48%);transform:none}
[data-ck-accept]:hover{background:color-mix(in oklab,var(--ck-accent),#fff 10%)}
[data-ck-accept]:active{box-shadow:0 1px 0 color-mix(in oklab, var(--ck-accent), #000 48%);translate:0 3px}\`;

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
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
      data-cookie-banner=""
      className={\`[container-type:inline-size] absolute left-[16px] right-[16px] bottom-[16px] z-[1000] flex flex-col items-stretch text-[color:var(--ck-fg)] pointer-events-none \${className}\`}
      data-theme={theme}
      data-layout={layout}
      data-fixed={fixed || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ck-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      {(state === 'in' || state === 'out') && (
        <div data-m="pane"
          data-ck-panel=""
          className="w-full max-w-[1120px] mx-auto [border:1px_solid_var(--ck-line)] rounded-[16px] bg-[var(--ck-bg)] [box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] [pointer-events:auto] [animation:cookie-banner-in_0.5s_cubic-bezier(0.3,1.5,0.5,1)]"
          role="dialog" onKeyDown={onKey}
          aria-labelledby={\`\${id}-t\`}
          aria-describedby={\`\${id}-d\`}
          data-state={state}
        >
          <div data-ck-main="" className="grid grid-cols-[28px_minmax(0,1fr)] gap-[14px_16px] p-[20px]">
            <svg
              data-ck-icon=""
              className="w-[28px] h-[28px] fill-none [stroke:var(--ck-accent)] [stroke-width:1.7] [stroke-linecap:round] [stroke-linejoin:round] [animation:cookie-banner-wobble_1.2s_0.5s]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d={COOKIE} />
            </svg>
            <div className="min-w-[0]">
              <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} id={\`\${id}-t\`} className="m-[2px_0_4px] [font-size:16px] font-semibold">
                {title}
              </p>
              <p id={\`\${id}-d\`} className="m-0 text-[color:var(--ck-muted)] [font-size:14px] leading-[1.5]">
                {text}{' '}
                {policyLabel && (
                  <a data-ck-link="" className="text-[color:var(--ck-fg)] [text-decoration:underline] [text-underline-offset:3px]" href={policyHref}>
                    {policyLabel}
                  </a>
                )}
              </p>
            </div>
            <div data-ck-buttons="" className="flex flex-wrap gap-[8px] [grid-column:1/-1]">
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                type="button"
                data-ck-ghost=""
                className="[border:1px_solid_var(--ck-line)] bg-transparent text-inherit"
                aria-expanded={prefs}
                aria-controls={\`\${id}-p\`}
                onClick={() => setPrefs((p) => !p)}
              >
                {settingsLabel}
              </button>
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                type="button"
                data-ck-ghost=""
                className="[border:1px_solid_var(--ck-line)] bg-transparent text-inherit"
                onClick={() => decide(all(false))}
              >
                {rejectLabel}
              </button>
              <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" data-ck-accept="" onClick={() => decide(all(true))}>
                {acceptLabel}
              </button>
            </div>
          </div>

          <div
            id={\`\${id}-p\`}
            data-ck-prefs=""
            className="grid grid-rows-[0fr] [transition:grid-template-rows_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
            data-open={prefs || undefined}
          >
            <div className="min-h-[0] overflow-hidden">
              <ul data-ck-list="" className="grid gap-[0_28px] m-[0_20px] p-0 [border-top:1px_solid_var(--ck-line)] list-none">
                {categories.map((c) => (
                  <li key={c.key} className="flex items-center justify-between gap-[16px] p-[14px_0] [border-bottom:1px_solid_var(--ck-line)]">
                    <div>
                      <p className="m-0 [font-size:14px] font-semibold">{c.label}</p>
                      {c.text && <p className="m-[2px_0_0] text-[color:var(--ck-muted)] [font-size:13px] leading-[1.45]">{c.text}</p>}
                    </div>
                    <button data-m="lever" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                      type="button"
                      role="switch"
                      data-ck-switch=""
                      className="relative flex-none w-[44px] h-[26px] p-0 border-0 rounded-full bg-[var(--ck-off)] cursor-pointer [transition:background_0.25s]"
                      aria-checked={!!choice[c.key]}
                      aria-label={c.label}
                      disabled={c.required}
                      tabIndex={prefs ? 0 : -1}
                      data-on={choice[c.key] || undefined}
                      onClick={() => setChoice((x) => ({ ...x, [c.key]: !x[c.key] }))}
                    >
                      <span data-m="knob"
                        data-ck-knob=""
                        className="absolute top-[3px] left-[3px] w-[20px] h-[20px] rounded-full bg-[#ffffff] [transition:transform_0.3s_cubic-bezier(0.3,1.5,0.5,1)]"
                      />
                    </button>
                  </li>
                ))}
              </ul>
              <div data-ck-save-row="" className="flex justify-end p-[16px_20px_20px]">
                <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  data-ck-accept=""
                 
                  tabIndex={prefs ? 0 : -1}
                  onClick={() => decide(choice)}
                >
                  {saveLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {state === 'done' && reopenButton && (
        <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
          type="button"
          data-ck-reopen=""
          className="grid place-items-center self-start w-[46px] h-[46px] p-0 [border:1px_solid_var(--ck-line)] rounded-full bg-[var(--ck-bg)] text-[color:var(--ck-accent)] [box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] cursor-pointer [pointer-events:auto] [animation:cookie-banner-pop_0.4s_cubic-bezier(0.3,1.5,0.5,1)] [transition:transform_0.2s]"
          aria-label="Cookie settings"
          title="Cookie settings"
          onClick={() => { follow.current = true; setState('in'); }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={COOKIE} />
          </svg>
        </button>
      )}
    <style>{mech}</style></div>
  );
}
`;export{e as default};