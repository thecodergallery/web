var e=`import { useEffect, useId, useState, type CSSProperties } from 'react';\r
import './CookieBanner.css';\r
\r
export interface CookieCategory {\r
  key: string;\r
  label: string;\r
  text?: string;\r
  /** Always on and can't be switched off, such as cookies the site needs to work. */\r
  required?: boolean;\r
}\r
\r
export type Consent = Record<string, boolean>;\r
\r
/**\r
 * CookieBanner — a cookie consent bar. It slides up after a moment with\r
 * Accept, Reject and Preferences; Preferences opens switches for each kind\r
 * of cookie. The choice is remembered, and a small cookie button lets people\r
 * change their mind later. Works as a wide bar or a corner card. Dark or\r
 * light theme, flat colours. Zero dependencies.\r
 */\r
export interface CookieBannerProps {\r
  title?: string;\r
  text?: string;\r
  policyLabel?: string;\r
  policyHref?: string;\r
  acceptLabel?: string;\r
  rejectLabel?: string;\r
  settingsLabel?: string;\r
  saveLabel?: string;\r
  /** The kinds of cookies: { key, label, text?, required? }. */\r
  categories?: CookieCategory[];\r
  /** 'bar' spans the bottom of the screen; 'card' sits in the bottom-left corner. */\r
  layout?: 'bar' | 'card';\r
  /** Pins it to the screen. Turn off to place it inside a positioned box. */\r
  fixed?: boolean;\r
  /** Milliseconds before it slides up. */\r
  delay?: number;\r
  /** localStorage key for the choice. Empty forgets the choice on reload. */\r
  storageKey?: string;\r
  /** Shows a small cookie button after a choice, to change it later. */\r
  reopenButton?: boolean;\r
  /** Gets the choice, such as { necessary: true, analytics: false }. */\r
  onConsent?: (consent: Consent) => void;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the main button and switches. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const COOKIE = 'M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.5-3A3 3 0 0 1 14 5.5 3 3 0 0 1 12 3z M8.5 10.5v.01 M11 15v.01 M15.5 14.5v.01 M7.5 15.5v.01';\r
\r
export default function CookieBanner({\r
  title = 'We use cookies',\r
  text = 'Some keep this site working. Others help us see what people use, so we can make it better. You choose which ones we use.',\r
  policyLabel = 'Cookie policy',\r
  policyHref = '/cookies',\r
  acceptLabel = 'Accept all',\r
  rejectLabel = 'Reject',\r
  settingsLabel = 'Preferences',\r
  saveLabel = 'Save choices',\r
  categories = [\r
    { key: 'necessary', label: 'Needed to run the site', text: 'Signing in, security and remembering this choice.', required: true },\r
    { key: 'analytics', label: 'Analytics', text: 'Counting visits so we can see which pages help.' },\r
    { key: 'marketing', label: 'Marketing', text: 'Showing you relevant ads on other sites.' },\r
    { key: 'preferences', label: 'Preferences', text: 'Remembering things like your language.' },\r
  ],\r
  layout = 'bar', // 'bar' | 'card'\r
  fixed = true,\r
  delay = 600,\r
  storageKey = 'cookie-consent',\r
  reopenButton = true,\r
  onConsent,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: CookieBannerProps) {\r
  const id = useId();\r
  const [state, setState] = useState<'wait' | 'in' | 'out' | 'done'>('wait');\r
  const [prefs, setPrefs] = useState(false);\r
  const [choice, setChoice] = useState<Consent>(() => Object.fromEntries(categories.map((c) => [c.key, !!c.required])));\r
\r
  useEffect(() => {\r
    let saved: Consent | null = null;\r
    try {\r
      if (storageKey) saved = JSON.parse(localStorage.getItem(storageKey) || 'null');\r
    } catch {\r
      saved = null;\r
    }\r
    if (saved) {\r
      const frame = requestAnimationFrame(() => {\r
        setChoice((c) => ({ ...c, ...saved }));\r
        setState('done');\r
      });\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    const t = setTimeout(() => setState('in'), delay);\r
    return () => clearTimeout(t);\r
  }, [storageKey, delay]);\r
\r
  const decide = (consent: Consent) => {\r
    setChoice(consent);\r
    try {\r
      if (storageKey) localStorage.setItem(storageKey, JSON.stringify(consent));\r
    } catch {\r
      /* storage may be blocked; the choice still counts for this visit */\r
    }\r
    onConsent?.(consent);\r
    setState('out');\r
    setTimeout(() => {\r
      setState('done');\r
      setPrefs(false);\r
    }, 380);\r
  };\r
\r
  const all = (on: boolean) => Object.fromEntries(categories.map((c) => [c.key, on || !!c.required]));\r
\r
  return (\r
    <div\r
      className={\`cookie-banner \${className}\`}\r
      data-theme={theme}\r
      data-layout={layout}\r
      data-fixed={fixed || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ck-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      {(state === 'in' || state === 'out') && (\r
        <div className="cookie-banner__panel" role="dialog" aria-labelledby={\`\${id}-t\`} aria-describedby={\`\${id}-d\`} data-state={state}>\r
          <div className="cookie-banner__main">\r
            <svg className="cookie-banner__icon" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d={COOKIE} />\r
            </svg>\r
            <div className="cookie-banner__copy">\r
              <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id={\`\${id}-t\`} className="cookie-banner__title">\r
                {title}\r
              </p>\r
              <p id={\`\${id}-d\`} className="cookie-banner__text">\r
                {text}{' '}\r
                {policyLabel && (\r
                  <a className="cookie-banner__link" href={policyHref}>\r
                    {policyLabel}\r
                  </a>\r
                )}\r
              </p>\r
            </div>\r
            <div className="cookie-banner__buttons">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="cookie-banner__ghost" aria-expanded={prefs} aria-controls={\`\${id}-p\`} onClick={() => setPrefs((p) => !p)}>\r
                {settingsLabel}\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="cookie-banner__ghost" onClick={() => decide(all(false))}>\r
                {rejectLabel}\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="cookie-banner__accept" onClick={() => decide(all(true))}>\r
                {acceptLabel}\r
              </button>\r
            </div>\r
          </div>\r
\r
          <div id={\`\${id}-p\`} className="cookie-banner__prefs" data-open={prefs || undefined}>\r
            <div className="cookie-banner__prefs-inner">\r
              <ul className="cookie-banner__list">\r
                {categories.map((c) => (\r
                  <li key={c.key} className="cookie-banner__row">\r
                    <div>\r
                      <p className="cookie-banner__row-label">{c.label}</p>\r
                      {c.text && <p className="cookie-banner__row-text">{c.text}</p>}\r
                    </div>\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      role="switch"\r
                      className="cookie-banner__switch"\r
                      aria-checked={!!choice[c.key]}\r
                      aria-label={c.label}\r
                      disabled={c.required}\r
                      tabIndex={prefs ? 0 : -1}\r
                      data-on={choice[c.key] || undefined}\r
                      onClick={() => setChoice((x) => ({ ...x, [c.key]: !x[c.key] }))}\r
                    >\r
                      <span className="cookie-banner__knob" />\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
              <div className="cookie-banner__save-row">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="cookie-banner__accept" tabIndex={prefs ? 0 : -1} onClick={() => decide(choice)}>\r
                  {saveLabel}\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      )}\r
\r
      {state === 'done' && reopenButton && (\r
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="cookie-banner__reopen" aria-label="Cookie settings" title="Cookie settings" onClick={() => setState('in')}>\r
          <svg viewBox="0 0 24 24" aria-hidden="true">\r
            <path d={COOKIE} />\r
          </svg>\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};