var e=`import { useEffect, useId, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-cookie-banner]{--ck-bg:var(--cg-bg, #1b1b18);--ck-fg:var(--cg-fg, #ece8df);--ck-muted:var(--cg-muted, rgba(236,232,223,0.66));--ck-line:var(--cg-border, rgba(236,232,223,0.16));--ck-soft:rgba(236,232,223,0.07);--ck-off:rgba(236,232,223,0.22)}\r
[data-cookie-banner][data-fixed]{position:fixed}\r
[data-cookie-banner][data-theme='light']{--ck-bg:var(--cg-bg, #ffffff);--ck-fg:var(--cg-fg, #121210);--ck-muted:var(--cg-muted, rgba(18,18,16,0.64));--ck-line:var(--cg-border, rgba(18,18,16,0.14));--ck-soft:rgba(18,18,16,0.05);--ck-off:rgba(18,18,16,0.2)}\r
[data-cookie-banner][data-layout='card']{align-items:flex-start}\r
[data-cookie-banner][data-layout='card'] [data-ck-panel]{max-width:420px;margin:0}\r
[data-ck-panel][data-state='out']{animation:cookie-banner-out 0.38s cubic-bezier(0.5,0,0.75,0) forwards}\r
@keyframes cookie-banner-in{from{opacity:0;transform:translateY(40px) scale(0.98)}to{opacity:1;transform:none}}\r
@keyframes cookie-banner-out{to{opacity:0;transform:translateY(40px) scale(0.98)}}\r
@keyframes cookie-banner-wobble{20%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}70%{transform:rotate(-5deg)}}\r
[data-ck-ghost],[data-ck-accept]{flex:1 1 auto;padding:11px 18px;border-radius:999px;font:inherit;font-size:14px;font-weight:600;white-space:nowrap;cursor:pointer;transition:background 0.2s,transform 0.2s}\r
[data-ck-ghost]:hover{background:var(--ck-soft)}\r
[data-ck-ghost][aria-expanded='true']{border-color:var(--ck-accent)}\r
[data-ck-accept]:hover{transform:translateY(-1px)}\r
[data-ck-ghost]:focus-visible,[data-ck-accept]:focus-visible,[data-ck-link]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}\r
[data-ck-prefs][data-open]{grid-template-rows:1fr}\r
[data-ck-switch][data-on]{background:var(--ck-accent)}\r
[data-ck-switch]:disabled{opacity:0.55;cursor:not-allowed}\r
[data-ck-switch]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}\r
[data-ck-switch][data-on] [data-ck-knob]{transform:translateX(18px)}\r
[data-ck-save-row] [data-ck-accept]{flex:0 0 auto}\r
[data-ck-reopen]:hover{transform:rotate(-12deg) scale(1.06)}\r
[data-ck-reopen]:focus-visible{outline:2px solid var(--cg-focus,var(--ck-fg));outline-offset:2px}\r
[data-ck-reopen] svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\r
@keyframes cookie-banner-pop{from{opacity:0;transform:scale(0.5)}}\r
@container (min-width:760px){[data-ck-main]{grid-template-columns:28px minmax(0,1fr) auto;align-items:center;padding:20px 24px}[data-ck-buttons]{grid-column:auto;flex-wrap:nowrap}[data-ck-list]{grid-template-columns:repeat(2,minmax(0,1fr));margin:0 24px}[data-ck-save-row]{padding:16px 24px 22px}[data-cookie-banner][data-layout='card'] [data-ck-main]{grid-template-columns:28px minmax(0,1fr)}[data-cookie-banner][data-layout='card'] [data-ck-buttons]{grid-column:1 / -1;flex-wrap:wrap}[data-cookie-banner][data-layout='card'] [data-ck-list]{grid-template-columns:minmax(0,1fr);margin:0 20px}}\r
@media (prefers-reduced-motion:reduce){[data-ck-panel],[data-ck-panel][data-state='out'],[data-ck-icon],[data-ck-reopen]{animation:none}[data-ck-prefs],[data-ck-knob]{transition:none}}\`;\r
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
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
      data-cookie-banner=""\r
      className={\`[container-type:inline-size] absolute left-[16px] right-[16px] bottom-[16px] z-[1000] flex flex-col items-stretch text-[color:var(--ck-fg)] pointer-events-none \${className}\`}\r
      data-theme={theme}\r
      data-layout={layout}\r
      data-fixed={fixed || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ck-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      {(state === 'in' || state === 'out') && (\r
        <div\r
          data-ck-panel=""\r
          className="w-full max-w-[1120px] mx-auto [border:1px_solid_var(--ck-line)] rounded-[24px] bg-[var(--ck-bg)] [box-shadow:0_24px_60px_-20px_rgba(0,0,0,0.45)] [pointer-events:auto] [animation:cookie-banner-in_0.5s_cubic-bezier(0.2,0.9,0.2,1.1)]"\r
          role="dialog"\r
          aria-labelledby={\`\${id}-t\`}\r
          aria-describedby={\`\${id}-d\`}\r
          data-state={state}\r
        >\r
          <div data-ck-main="" className="grid grid-cols-[28px_minmax(0,1fr)] gap-[14px_16px] p-[20px]">\r
            <svg\r
              data-ck-icon=""\r
              className="w-[28px] h-[28px] fill-none [stroke:var(--ck-accent)] [stroke-width:1.7] [stroke-linecap:round] [stroke-linejoin:round] [animation:cookie-banner-wobble_1.2s_0.5s]"\r
              viewBox="0 0 24 24"\r
              aria-hidden="true"\r
            >\r
              <path d={COOKIE} />\r
            </svg>\r
            <div className="min-w-[0]">\r
              <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id={\`\${id}-t\`} className="m-[2px_0_4px] [font-size:16px] font-semibold">\r
                {title}\r
              </p>\r
              <p id={\`\${id}-d\`} className="m-0 text-[color:var(--ck-muted)] [font-size:14px] leading-[1.5]">\r
                {text}{' '}\r
                {policyLabel && (\r
                  <a data-ck-link="" className="text-[color:var(--ck-fg)] [text-decoration:underline] [text-underline-offset:3px]" href={policyHref}>\r
                    {policyLabel}\r
                  </a>\r
                )}\r
              </p>\r
            </div>\r
            <div data-ck-buttons="" className="flex flex-wrap gap-[8px] [grid-column:1/-1]">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-ck-ghost=""\r
                className="[border:1px_solid_var(--ck-line)] bg-transparent text-inherit"\r
                aria-expanded={prefs}\r
                aria-controls={\`\${id}-p\`}\r
                onClick={() => setPrefs((p) => !p)}\r
              >\r
                {settingsLabel}\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-ck-ghost=""\r
                className="[border:1px_solid_var(--ck-line)] bg-transparent text-inherit"\r
                onClick={() => decide(all(false))}\r
              >\r
                {rejectLabel}\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" data-ck-accept="" className="border-0 bg-[var(--ck-accent)] text-[var(--cg-ink,#121210)]" onClick={() => decide(all(true))}>\r
                {acceptLabel}\r
              </button>\r
            </div>\r
          </div>\r
\r
          <div\r
            id={\`\${id}-p\`}\r
            data-ck-prefs=""\r
            className="grid grid-rows-[0fr] [transition:grid-template-rows_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"\r
            data-open={prefs || undefined}\r
          >\r
            <div className="min-h-[0] overflow-hidden">\r
              <ul data-ck-list="" className="grid gap-[0_28px] m-[0_20px] p-0 [border-top:1px_solid_var(--ck-line)] list-none">\r
                {categories.map((c) => (\r
                  <li key={c.key} className="flex items-center justify-between gap-[16px] p-[14px_0] [border-bottom:1px_solid_var(--ck-line)]">\r
                    <div>\r
                      <p className="m-0 [font-size:14px] font-semibold">{c.label}</p>\r
                      {c.text && <p className="m-[2px_0_0] text-[color:var(--ck-muted)] [font-size:13px] leading-[1.45]">{c.text}</p>}\r
                    </div>\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      role="switch"\r
                      data-ck-switch=""\r
                      className="relative flex-none w-[44px] h-[26px] p-0 border-0 rounded-full bg-[var(--ck-off)] cursor-pointer [transition:background_0.25s]"\r
                      aria-checked={!!choice[c.key]}\r
                      aria-label={c.label}\r
                      disabled={c.required}\r
                      tabIndex={prefs ? 0 : -1}\r
                      data-on={choice[c.key] || undefined}\r
                      onClick={() => setChoice((x) => ({ ...x, [c.key]: !x[c.key] }))}\r
                    >\r
                      <span\r
                        data-ck-knob=""\r
                        className="absolute top-[3px] left-[3px] w-[20px] h-[20px] rounded-full bg-[#ffffff] [transition:transform_0.3s_cubic-bezier(0.3,1.5,0.5,1)]"\r
                      />\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
              <div data-ck-save-row="" className="flex justify-end p-[16px_20px_20px]">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-ck-accept=""\r
                  className="border-0 bg-[var(--ck-accent)] text-[var(--cg-ink,#121210)]"\r
                  tabIndex={prefs ? 0 : -1}\r
                  onClick={() => decide(choice)}\r
                >\r
                  {saveLabel}\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      )}\r
\r
      {state === 'done' && reopenButton && (\r
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
          type="button"\r
          data-ck-reopen=""\r
          className="grid place-items-center self-start w-[46px] h-[46px] p-0 [border:1px_solid_var(--ck-line)] rounded-full bg-[var(--ck-bg)] text-[color:var(--ck-accent)] [box-shadow:0_10px_30px_-12px_rgba(0,0,0,0.5)] cursor-pointer [pointer-events:auto] [animation:cookie-banner-pop_0.4s_cubic-bezier(0.3,1.5,0.5,1)] [transition:transform_0.2s]"\r
          aria-label="Cookie settings"\r
          title="Cookie settings"\r
          onClick={() => setState('in')}\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true">\r
            <path d={COOKIE} />\r
          </svg>\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};