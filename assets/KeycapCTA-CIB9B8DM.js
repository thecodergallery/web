var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));\r
\r
const STYLES = \`[data-keycap-cta]{--kc-bg:var(--cg-bg, #121210);--kc-fg:var(--cg-fg, #ece8df);--kc-muted:var(--cg-muted, rgba(236,232,223,.62));--kc-key:var(--cg-paper, #ece8df);--kc-key-text:var(--cg-ink, #121210)}\r
[data-keycap-cta][data-theme=light]{--kc-bg:var(--cg-bg, #d7e1eb);--kc-fg:var(--cg-fg, #1b2736);--kc-muted:var(--cg-muted, rgba(18,18,16,.62));--kc-key:#1b1b18;--kc-key-text:var(--cg-paper, #ece8df)}\r
[data-kc-inner]{--kc-size:min(96px,calc((100cqi - 40px) / (var(--kc-units) * 1.18)));--kc-depth:calc(var(--kc-size) * 0.11)}\r
[data-kc-key]{--kc-c:var(--kc-key);box-shadow:0 var(--kc-depth) 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4)}\r
[data-kc-key][data-tone=accent]{--kc-c:var(--kc-accent);color:var(--cg-ink, #121210)}\r
[data-kc-key][data-down]{transform:translateY(calc(var(--kc-depth) - 1px));box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}\r
[data-kc-enter]{--kc-c:var(--kc-accent);box-shadow:0 7px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4)}\r
[data-kc-enter]:hover{transform:translateY(2px);box-shadow:0 5px 0 color-mix(in srgb,var(--kc-c) 66%,#000)}\r
[data-kc-enter]:active,[data-kc-enter][data-down]{transform:translateY(6px);box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}\r
[data-kc-enter][data-armed]{outline:2px solid var(--kc-accent);outline-offset:6px;animation:keycap-cta-ready 1.2s ease-in-out infinite}\r
[data-kc-enter]:focus-visible{outline:2px solid var(--kc-fg);outline-offset:6px}\r
@keyframes keycap-cta-ready{50%{outline-offset:10px}}\r
@media (hover:none){[data-kc-hint]{display:none}}\r
@container (max-width:520px){[data-kc-hint]{display:none}}\r
@media (prefers-reduced-motion:reduce){[data-kc-key],[data-kc-enter]{transition:none}[data-kc-enter][data-armed]{animation:none}}\`;\r
\r
/**\r
 * KeycapCTA — a call-to-action section whose headline is spelled out in\r
 * chunky 3D keycaps. The keys ripple now and then, press when you click\r
 * them, and press along with your real keyboard. Type the word and the\r
 * Enter key lights up: press Enter to go. Sizes itself to its own width.\r
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface KeycapCTAProps {\r
  /** Small label above the keys. */\r
  eyebrow?: string;\r
  /** Letters on the keys. Keys after a space use the accent colour. */\r
  word?: string;\r
  text?: string;\r
  /** Text on the Enter key button. */\r
  primaryLabel?: string;\r
  /** Where the Enter key goes. */\r
  primaryHref?: string;\r
  /** Press keys along with the real keyboard while the section is on screen. */\r
  keyboard?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function KeycapCTA({\r
  eyebrow = 'Ready when you are',\r
  word = 'SHIP IT', // the keys; a space starts the accent word\r
  text = 'Everything you need to launch this week. Free while you build, fair when you grow.',\r
  primaryLabel = 'Start building',\r
  primaryHref = '#',\r
  keyboard = true, // press along with the real keyboard while in view\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#FF7149',\r
  className = '',\r
}: KeycapCTAProps) {\r
  const chars = Array.from(String(word).toUpperCase());\r
  const letters = chars.filter((c) => c !== ' ');\r
  const firstSpace = chars.indexOf(' ');\r
  const units = letters.length + (chars.length - letters.length) * 0.6;\r
\r
  const rootRef = useRef<HTMLElement>(null);\r
  const linkRef = useRef<HTMLAnchorElement>(null);\r
  const [down, setDown] = useState(() => new Set<number>());\r
  const [enter, setEnter] = useState(false);\r
  const [armed, setArmed] = useState(false);\r
  const live = useRef({ chars, letters, armed, keyboard });\r
  useEffect(() => {\r
    live.current = { chars, letters, armed, keyboard };\r
  });\r
\r
  const press = (i: number, on: boolean) =>\r
    setDown((s) => {\r
      if (s.has(i) === on) return s;\r
      const next = new Set(s);\r
      if (on) next.add(i);\r
      else next.delete(i);\r
      return next;\r
    });\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let visible = false;\r
    let progress = 0;\r
    let touched = 0; // last time someone pressed a key\r
    if (!root) return;\r
    const timers: ReturnType<typeof setTimeout>[] = [];\r
\r
    // now and then a ripple runs along the keys\r
    const wave = () => {\r
      if (!visible || still || performance.now() - touched < 6000) return;\r
      live.current.chars.forEach((c, i) => {\r
        if (c === ' ') return;\r
        timers.push(setTimeout(() => press(i, true), i * 85));\r
        timers.push(setTimeout(() => press(i, false), i * 85 + 150));\r
      });\r
    };\r
    const loop = setInterval(wave, 4200);\r
    const io = new IntersectionObserver(([e]) => {\r
      visible = e!.isIntersecting;\r
      if (visible) timers.push(setTimeout(wave, 500));\r
    });\r
    io.observe(root);\r
\r
    const onDown = (e: KeyboardEvent) => {\r
      const { chars, letters, armed, keyboard } = live.current;\r
      if (!keyboard || !visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;\r
      touched = performance.now();\r
      if (e.key === 'Enter' && armed) {\r
        e.preventDefault();\r
        setEnter(true);\r
        timers.push(setTimeout(() => linkRef.current?.click(), 160));\r
        return;\r
      }\r
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';\r
      if (!k) return;\r
      chars.forEach((c, i) => c === k && press(i, true));\r
      progress = k === letters[progress] ? progress + 1 : k === letters[0] ? 1 : 0;\r
      if (progress >= letters.length) {\r
        progress = 0;\r
        setArmed(true);\r
      }\r
    };\r
    const onUp = (e: KeyboardEvent) => {\r
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';\r
      live.current.chars.forEach((c, i) => c === k && press(i, false));\r
      if (e.key === 'Enter') setEnter(false);\r
    };\r
    const clear = () => {\r
      setDown(new Set<number>());\r
      setEnter(false);\r
    };\r
    window.addEventListener('keydown', onDown);\r
    window.addEventListener('keyup', onUp);\r
    window.addEventListener('blur', clear);\r
    return () => {\r
      clearInterval(loop);\r
      timers.forEach(clearTimeout);\r
      io.disconnect();\r
      window.removeEventListener('keydown', onDown);\r
      window.removeEventListener('keyup', onUp);\r
      window.removeEventListener('blur', clear);\r
    };\r
  }, []);\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      data-keycap-cta="" className={\`bg-[var(--kc-bg)] text-[color:var(--kc-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--kc-accent': \`var(--cg-accent, \${accent})\`, '--kc-units': units } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-kc-inner className="mx-auto flex max-w-[1240px] flex-col items-center px-5 py-[clamp(72px,11cqi,140px)] text-center">\r
        {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--kc-muted)]">{eyebrow}</span>}\r
        <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-8 flex gap-[calc(var(--kc-size)*0.16)] pb-[var(--kc-depth)] text-[calc(var(--kc-size)*0.42)] font-semibold leading-none">\r
          <span className="sr-only">{word}</span>\r
          {chars.map((c, i) =>\r
            c === ' ' ? (\r
              <i key={i} className="w-[calc(var(--kc-size)*0.45)]" aria-hidden="true" />\r
            ) : (\r
              <span\r
                key={i}\r
                data-kc-key className="grid h-[var(--kc-size)] w-[var(--kc-size)] cursor-pointer touch-manipulation select-none place-items-center rounded-[calc(var(--kc-size)*0.2)] bg-[var(--kc-c)] text-[color:var(--kc-key-text)]"\r
                data-tone={firstSpace >= 0 && i > firstSpace ? 'accent' : undefined}\r
                data-down={down.has(i) || undefined}\r
                aria-hidden="true"\r
                onPointerDown={() => press(i, true)}\r
                onPointerUp={() => press(i, false)}\r
                onPointerLeave={() => press(i, false)}\r
              >\r
                {c}\r
              </span>\r
            ),\r
          )}\r
        </h2>\r
        {text && <p className="mb-0 mt-9 max-w-[30em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--kc-muted)] [text-wrap:balance]">{text}</p>}\r
        <a ref={linkRef} data-kc-enter className="mt-9 inline-flex h-[58px] items-center gap-3.5 rounded-[14px] bg-[var(--kc-c)] px-7 text-base font-semibold text-[var(--cg-ink,#121210)] no-underline" href={primaryHref} data-down={enter || undefined} data-armed={armed || undefined}>\r
          {primaryLabel}\r
          <span className="text-[1.25em] opacity-70" aria-hidden="true">\r
            ↵\r
          </span>\r
        </a>\r
        {keyboard && (\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-kc-hint className="mb-0 mt-6 font-mono text-xs tracking-[0.08em] text-[color:var(--kc-muted)]" aria-hidden="true">\r
            {armed ? 'Now press Enter' : \`or type \${letters.join(' ')} on your keyboard\`}\r
          </p>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};