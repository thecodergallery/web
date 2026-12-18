var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-wordmark-footer]{--wf-bg:var(--cg-bg, #14284a);--wf-fg:var(--cg-fg, #fffaee);--wf-muted:var(--cg-muted, rgba(236,232,223,.6));--wf-line:var(--cg-border, rgba(236,232,223,.12))}\r
[data-wordmark-footer][data-theme=light]{--wf-bg:var(--cg-bg, #f4f1ea);--wf-fg:var(--cg-fg, #121210);--wf-muted:var(--cg-muted, rgba(18,18,16,.6));--wf-line:var(--cg-border, rgba(18,18,16,.12))}\r
@container (min-width:720px){[data-wf-top]{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}}\r
[data-wordmark-footer] a{color:inherit;text-decoration:none;transition:color .2s}\r
[data-wordmark-footer] a:hover{color:var(--wf-accent)}\r
[data-wordmark-footer] a:focus-visible{outline:2px solid var(--cg-focus,var(--wf-fg));outline-offset:3px;border-radius:3px}\r
[data-wf-word]{font-size:calc((100cqi - 5cqi) / (var(--wf-n) * .58))}\r
[data-wf-letter]{color:color-mix(in srgb,var(--wf-accent) var(--wf-t,0%),var(--wf-fg));transform:translateY(calc(var(--wf-up,0) * -1em));will-change:transform}\`;\r
\r
export type FooterColumn = { title: string; links: { label: string; href?: string }[] };\r
\r
/**\r
 * WordmarkFooter — a site footer that ends in your brand name, set as big\r
 * as the page is wide. Move the cursor across it and the letters lift away\r
 * from it, one by one, and settle back when you leave. Link columns, a\r
 * tagline and the small print sit above. Sizes itself to its own width.\r
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface WordmarkFooterProps {\r
  /** The giant word at the bottom. */\r
  word?: string;\r
  /** A line about you, top left. */\r
  tagline?: string;\r
  /** Link columns: { title, links: [{ label, href }] }. */\r
  columns?: FooterColumn[];\r
  /** Small print, bottom left. */\r
  note?: string;\r
  /** Small links, bottom right. */\r
  legal?: { label: string; href?: string }[];\r
  /** How far a letter lifts, as a share of its height (0 to 1). */\r
  wordSize?: number | string;\r
  clip?: boolean;\r
  lift?: number;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function WordmarkFooter({\r
  word = 'Northwind',\r
  tagline = 'Tools for small teams who make big things. Made with care, somewhere between two time zones.',\r
  columns = [\r
    { title: 'Product', links: [{ label: 'Features' }, { label: 'Pricing' }, { label: 'Changelog' }, { label: 'Roadmap' }] },\r
    { title: 'Company', links: [{ label: 'About' }, { label: 'Careers' }, { label: 'Press' }, { label: 'Contact' }] },\r
    { title: 'Elsewhere', links: [{ label: 'Instagram' }, { label: 'GitHub' }, { label: 'YouTube' }, { label: 'Newsletter' }] },\r
  ],\r
  note,\r
  legal = [{ label: 'Privacy' }, { label: 'Terms' }],\r
  wordSize = undefined,\r
  clip = true,\r
  lift = 0.22,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#FF9B45',\r
  className = '',\r
}: WordmarkFooterProps) {\r
  // The default note's year starts at the year this was written and updates after mount, so server rendering\r
  // (Next.js) never reads the clock. Pass note="" to hide it.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const footNote = note ?? \`© \${year} Northwind. All rights reserved.\`;\r
  const rootRef = useRef<HTMLElement>(null);\r
  const wordRef = useRef<HTMLDivElement>(null);\r
  const letters = Array.from(word);\r
  const liftRef = useRef(lift);\r
  useEffect(() => {\r
    liftRef.current = lift;\r
  });\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const wrap = wordRef.current;\r
    if (!root || !wrap) return;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    const els = Array.from(wrap.querySelectorAll<HTMLElement>('[data-wf-letter]'));\r
    const now = els.map(() => 0); // eased lift per letter, 0 to 1\r
    const want = els.map(() => 0);\r
    let centres: number[] = [];\r
    let size = 1;\r
    let raf = 0;\r
\r
    const measure = () => {\r
      if (wordSize !== undefined) {\r
        wrap.style.fontSize = typeof wordSize === 'number' ? wordSize + 'px' : wordSize;\r
      } else {\r
        // set the word exactly as wide as the footer\r
        wrap.style.fontSize = '100px';\r
        const room = wrap.clientWidth;\r
        const ink = (wrap.firstElementChild as HTMLElement | null)?.offsetWidth || 0;\r
        if (ink > 0) wrap.style.fontSize = \`\${Math.floor((100 * room) / ink) - 0.5}px\`;\r
      }\r
      const r = wrap.getBoundingClientRect();\r
      size = r.height || 1;\r
      centres = els.map((el) => {\r
        const b = el.getBoundingClientRect();\r
        return b.left - r.left + b.width / 2;\r
      });\r
    };\r
    const tick = () => {\r
      raf = 0;\r
      let moving = false;\r
      els.forEach((el, i) => {\r
        now[i]! += (want[i]! - now[i]!) * 0.16;\r
        if (Math.abs(want[i]! - now[i]!) > 0.002) moving = true;\r
        else now[i] = want[i]!;\r
        el.style.setProperty('--wf-up', now[i]!.toFixed(3));\r
        el.style.setProperty('--wf-t', \`\${Math.round((now[i]! / (liftRef.current || 1)) * 100)}%\`);\r
      });\r
      if (moving) raf = requestAnimationFrame(tick);\r
    };\r
    const kick = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
    const onMove = (e: PointerEvent) => {\r
      if (still) return;\r
      const r = wrap.getBoundingClientRect();\r
      const x = e.clientX - r.left;\r
      const y = e.clientY - r.top;\r
      const reach = size * 1.1; // how far the pull reaches sideways\r
      // stronger the nearer the cursor is, and the lower it sits on the word\r
      const near = Math.min(1, Math.max(0, 1.2 - Math.abs(y - size * 0.55) / size));\r
      centres.forEach((c, i) => {\r
        const d = Math.abs(x - c) / reach;\r
        want[i] = d < 1 ? (1 - d * d) * (1 - d * d) * near * liftRef.current : 0;\r
      });\r
      kick();\r
    };\r
    const onLeave = () => {\r
      want.fill(0);\r
      kick();\r
    };\r
    measure();\r
    // Observe width only. Font-size writes change the footer height.\r
    let lastWidth = -1;\r
    let frame = 0;\r
    let active = true;\r
    const schedule = () => {\r
      if (!active || frame) return;\r
      frame = requestAnimationFrame(() => {\r
        frame = 0;\r
        measure();\r
      });\r
    };\r
    const ro = new ResizeObserver(([entry]) => {\r
      if (entry!.contentRect.width === lastWidth) return;\r
      lastWidth = entry!.contentRect.width;\r
      schedule();\r
    });\r
    document.fonts?.ready.then(schedule);\r
    document.fonts?.addEventListener('loadingdone', schedule);\r
    ro.observe(root);\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      active = false;\r
      cancelAnimationFrame(frame);\r
      document.fonts?.removeEventListener('loadingdone', schedule);\r
      ro.disconnect();\r
      wrap.removeEventListener('pointermove', onMove);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [word, wordSize, clip]);\r
\r
  return (\r
    <footer\r
      ref={rootRef}\r
      data-wordmark-footer=""\r
      className={\`overflow-hidden bg-[var(--wf-bg)] text-[color:var(--wf-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--wf-accent': \`var(--cg-accent, \${accent})\`, '--wf-n': letters.length } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5cqi,56px)] pt-[clamp(56px,8cqi,100px)]">\r
        <div data-wf-top className="grid gap-11">\r
          {tagline && (\r
            <p className="m-0 max-w-[22em] text-[clamp(1.25rem,2.2cqi,1.625rem)] font-medium leading-[1.35] tracking-[-0.015em] [text-wrap:balance]">\r
              {tagline}\r
            </p>\r
          )}\r
          <nav className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-x-6 gap-y-8" aria-label="Footer">\r
            {columns.map((c) => (\r
              <div key={c.title}>\r
                <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--wf-muted)]">{c.title}</span>\r
                <ul className="m-0 mt-4 grid list-none gap-2.5 p-0 text-[15px]">\r
                  {c.links.map((l) => (\r
                    <li key={l.label}>\r
                      <a href={l.href || '#'}>{l.label}</a>\r
                    </li>\r
                  ))}\r
                </ul>\r
              </div>\r
            ))}\r
          </nav>\r
        </div>\r
        <div className="mt-[clamp(44px,6cqi,72px)] flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-[color:var(--wf-line)] pt-[22px] text-[13px] text-[color:var(--wf-muted)]">\r
          {footNote && <span>{footNote}</span>}\r
          {legal.length > 0 && (\r
            <span className="flex gap-5">\r
              {legal.map((l) => (\r
                <a key={l.label} href={l.href || '#'}>\r
                  {l.label}\r
                </a>\r
              ))}\r
            </span>\r
          )}\r
        </div>\r
      </div>\r
      <div\r
        ref={wordRef} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', ...(!clip && {lineHeight:1.2,paddingBottom:'0.2em'}) }}\r
        data-wf-word\r
        className="mx-[clamp(12px,2.5cqi,36px)] mt-[clamp(12px,2cqi,28px)] touch-pan-y select-none whitespace-nowrap font-bold leading-[0.78] tracking-[-0.055em]"\r
        aria-label={word}\r
        role="img"\r
      >\r
        <span className="inline-flex pt-[0.14em]">\r
          {letters.map((c, i) => (\r
            <span key={i} data-wf-letter className="inline-block" aria-hidden="true">\r
              {c === ' ' ? '\xA0' : c}\r
            </span>\r
          ))}\r
        </span>\r
      </div>\r
    </footer>\r
  );\r
}\r
`;export{e as default};