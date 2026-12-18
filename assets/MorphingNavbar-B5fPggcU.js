var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';\r
\r
const STYLES = \`[data-morphing-navbar]{--mn-bg:var(--cg-bg, #121210);--mn-fg:var(--cg-fg, #ece8df);--mn-muted:var(--cg-muted, rgba(236,232,223,.66));--mn-line:var(--cg-border, rgba(236,232,223,.12));--mn-card:var(--cg-card, #1c1c19);--mn-hover:rgba(236,232,223,.07)}\r
[data-morphing-navbar][data-theme=light]{--mn-bg:var(--cg-bg, #f4f1ea);--mn-fg:var(--cg-fg, #121210);--mn-muted:var(--cg-muted, rgba(18,18,16,.66));--mn-line:var(--cg-border, rgba(18,18,16,.1));--mn-card:var(--cg-card, #fbfaf6);--mn-hover:rgba(18,18,16,.05)}\r
[data-mn-frame]{transition:max-width .6s cubic-bezier(.3,.7,.2,1),transform .6s cubic-bezier(.3,.7,.2,1)}\r
[data-morphing-navbar][data-scrolled] [data-mn-frame]{max-width:min(720px,calc(100% - 48px));transform:translateY(12px)}\r
[data-mn-bar]{border-bottom-color:var(--mn-line);transition:height .6s cubic-bezier(.3,.7,.2,1),padding .6s cubic-bezier(.3,.7,.2,1),border-radius .6s cubic-bezier(.3,.7,.2,1),border-color .4s,background-color .4s}\r
[data-morphing-navbar][data-scrolled] [data-mn-bar]{height:56px;padding:0 8px 0 18px;border-color:var(--mn-line);border-radius:999px;background:var(--mn-card)}\r
[data-morphing-navbar] :is(a,button):focus-visible{outline:2px solid var(--cg-focus,var(--mn-fg));outline-offset:2px}\r
[data-mn-link][data-active]{background:var(--mn-hover);color:var(--mn-fg)}\r
[data-mn-link][data-active] svg{transform:rotate(180deg)}\r
[data-mn-burger] i:first-child{top:16px}[data-mn-burger] i:last-child{top:22px}\r
[data-mn-burger][data-on] i:first-child{transform:translateY(3px) rotate(45deg)}\r
[data-mn-burger][data-on] i:last-child{transform:translateY(-3px) rotate(-45deg)}\r
@container (max-width:400px){[data-mn-cta]{display:none}}\r
@container (min-width: 760px) {[data-mn-layout="auto"] [data-mn-links]{display:flex}[data-mn-layout="auto"] [data-mn-end],[data-mn-layout="auto"] [data-mn-brand]{flex:1 0 0}[data-mn-layout="auto"] [data-mn-signin]{display:inline}[data-mn-layout="auto"] [data-mn-burger],[data-mn-layout="auto"] [data-mn-sheet]{display:none}[data-mn-layout="auto"] [data-mn-mega]:has([data-mn-featured]){grid-template-columns:minmax(0,1fr) 250px}}\r
[data-mn-layout="desktop"] [data-mn-links]{display:flex}[data-mn-layout="desktop"] [data-mn-end],[data-mn-layout="desktop"] [data-mn-brand]{flex:1 0 0}[data-mn-layout="desktop"] [data-mn-signin]{display:inline}[data-mn-layout="desktop"] [data-mn-burger],[data-mn-layout="desktop"] [data-mn-sheet]{display:none}[data-mn-layout="desktop"] [data-mn-mega]:has([data-mn-featured]){grid-template-columns:minmax(0,1fr) 250px}\r
[data-mn-panel],[data-mn-sheet]{visibility:hidden;opacity:0;transform:translateY(-8px) scale(.98);transform-origin:top center;transition:opacity .25s,transform .35s cubic-bezier(.3,.7,.2,1),visibility 0s .35s}\r
[data-morphing-navbar][data-scrolled] :is([data-mn-panel],[data-mn-sheet]){right:0;left:0}\r
[data-mn-panel][data-show],[data-mn-sheet][data-show]{visibility:visible;opacity:1;transform:none;transition:opacity .25s,transform .35s cubic-bezier(.3,.7,.2,1)}\r
[data-mn-mega]{animation:morphing-navbar-in .35s cubic-bezier(.3,.7,.2,1)}\r
@keyframes morphing-navbar-in{from{opacity:0;transform:translateY(4px)}}\r
@media (prefers-reduced-motion:reduce){[data-morphing-navbar] *{transition:none!important;animation:none!important}}\`;\r
\r
export type NavSubItem = { title: string; text?: string; href?: string };\r
export type NavLink = { label: string; href?: string; items?: NavSubItem[]; featured?: NavSubItem };\r
\r
/**\r
 * MorphingNavbar — a site header that starts as a full-width bar and, once\r
 * you scroll, shrinks into a floating pill. Links with sub-pages open a\r
 * big dropdown panel with a featured card. On phones it folds into a menu\r
 * button and a full panel. Escape closes everything. Dark or light theme,\r
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface MorphingNavbarProps {\r
  /** Your name or logo text. */\r
  logo?: import('react').ReactNode;\r
  transparentAtTop?: boolean;\r
  mobileBreakpoint?: number;\r
  showCtaOnMobile?: boolean;\r
  brand?: string;\r
  brandHref?: string;\r
  /** The links: { label, href } or { label, items: [{ title, text, href }], featured } for a dropdown. */\r
  links?: NavLink[];\r
  /** Main button text. Empty hides it. */\r
  ctaLabel?: string;\r
  ctaHref?: string;\r
  /** Quiet link before the button. Empty hides it. */\r
  signInLabel?: string;\r
  signInHref?: string;\r
  /** Pixels of scrolling before the bar turns into a pill. */\r
  threshold?: number;\r
  /** Optional scrolling element; the window by default. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function MorphingNavbar({\r
  logo = undefined,\r
  transparentAtTop = false,\r
  mobileBreakpoint = 760,\r
  showCtaOnMobile = undefined,\r
  brand = 'Northwind',\r
  brandHref = '#',\r
  links = [\r
    {\r
      label: 'Product',\r
      items: [\r
        { title: 'Editor', text: 'Write and design in one place.', href: '#' },\r
        { title: 'Automations', text: 'Let the busywork run itself.', href: '#' },\r
        { title: 'Analytics', text: 'See what people actually use.', href: '#' },\r
        { title: 'Integrations', text: 'Connect the tools you have.', href: '#' },\r
      ],\r
      featured: { title: 'New: Offline mode', text: 'Work anywhere, sync when you are back.', href: '#' },\r
    },\r
    {\r
      label: 'Solutions',\r
      items: [\r
        { title: 'For startups', text: 'Move fast without the mess.', href: '#' },\r
        { title: 'For agencies', text: 'One home for every client.', href: '#' },\r
        { title: 'For enterprise', text: 'Control, audit and single sign-on.', href: '#' },\r
      ],\r
    },\r
    { label: 'Pricing', href: '#' },\r
    { label: 'Docs', href: '#' },\r
  ],\r
  ctaLabel = 'Get started',\r
  ctaHref = '#',\r
  signInLabel = 'Sign in',\r
  signInHref = '#',\r
  threshold = 40,\r
  scrollContainer,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: MorphingNavbarProps) {\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [width, setWidth] = useState(0);\r
  useEffect(() => {\r
    if (!rootRef.current || (mobileBreakpoint === 760 && showCtaOnMobile === undefined)) return;\r
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));\r
    observer.observe(rootRef.current);\r
    return () => observer.disconnect();\r
  }, [mobileBreakpoint, showCtaOnMobile]);\r
  const compact = width < mobileBreakpoint;\r
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);\r
  const hovered = useRef(-1); // dropdown just opened by hover, so the click that follows keeps it open\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(-1); // open dropdown\r
  const [mobile, setMobile] = useState(false); // phone menu open\r
\r
  useEffect(() => {\r
    const scroller: HTMLElement | Window = scrollContainer?.current || window;\r
    const read = () => setScrolled((!(scroller instanceof HTMLElement) ? window.scrollY : scroller.scrollTop) > threshold);\r
    read();\r
    scroller.addEventListener('scroll', read, { passive: true });\r
    return () => scroller.removeEventListener('scroll', read);\r
  }, [scrollContainer, threshold]);\r
\r
  useEffect(() => {\r
    const onKey = (e: KeyboardEvent) => {\r
      if (e.key !== 'Escape') return;\r
      const root = rootRef.current;\r
      if (root?.contains(document.activeElement)) {\r
        const trigger = root.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');\r
        trigger?.focus();\r
      }\r
      setMenu(-1);\r
      setMobile(false);\r
    };\r
    const onDown = (e: PointerEvent) => {\r
      if (!rootRef.current?.contains(e.target as Node)) {\r
        setMenu(-1);\r
        setMobile(false);\r
      }\r
    };\r
    window.addEventListener('keydown', onKey);\r
    window.addEventListener('pointerdown', onDown);\r
    return () => {\r
      window.removeEventListener('keydown', onKey);\r
      window.removeEventListener('pointerdown', onDown);\r
      clearTimeout(closeTimer.current);\r
    };\r
  }, []);\r
\r
  const hold = (i: number) => {\r
    clearTimeout(closeTimer.current);\r
    hovered.current = i;\r
    setMenu(i);\r
  };\r
  const release = () => {\r
    hovered.current = -1;\r
    clearTimeout(closeTimer.current);\r
    closeTimer.current = setTimeout(() => setMenu(-1), 160);\r
  };\r
  const panel = menu >= 0 ? links[menu] : undefined;\r
\r
  return (\r
    <header\r
      ref={rootRef}\r
      data-morphing-navbar=""\r
      className={\`sticky top-0 z-50 text-sm text-[color:var(--mn-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      data-mn-layout={mobileBreakpoint === 760 ? 'auto' : compact ? 'mobile' : 'desktop'}\r
      data-scrolled={scrolled || undefined}\r
      data-open={(panel?.items && true) || mobile || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--mn-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-mn-frame className="relative mx-auto w-full max-w-full" onPointerLeave={(e) => e.pointerType !== 'touch' && release()}>\r
        <nav style={transparentAtTop && !scrolled ? {background:'transparent',borderColor:'transparent'} : undefined}\r
          data-mn-bar\r
          className="flex h-[68px] items-center gap-2 rounded-none border border-transparent bg-[var(--mn-bg)] px-[clamp(16px,4cqi,40px)]"\r
          aria-label="Main"\r
        >\r
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-mn-brand\r
            className="mr-auto inline-flex flex-none items-center gap-2.5 text-base font-semibold tracking-[-0.01em] text-inherit no-underline"\r
            href={brandHref}\r
          >\r
            {logo ?? <><i className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--mn-accent)] text-sm not-italic text-[var(--cg-ink,#121210)]" aria-hidden="true">\r
              {brand.charAt(0)}\r
            </i>\r
            {brand}</>}\r
          </a>\r
          <ul data-mn-links className="m-0 hidden list-none items-center gap-0.5 p-0">\r
            {links.map((l, i) => (\r
              <li key={l.label}>\r
                {l.items?.length ? (\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    data-mn-link\r
                    className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 font-[inherit] font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)] hover:text-[color:var(--mn-fg)]"\r
                    aria-expanded={menu === i}\r
                    data-active={menu === i || undefined}\r
                    onPointerEnter={(e) => e.pointerType !== 'touch' && hold(i)}\r
                    onClick={() => {\r
                      if (hovered.current === i) {\r
                        hovered.current = -1;\r
                        setMenu(i);\r
                      } else setMenu((m) => (m === i ? -1 : i));\r
                    }}\r
                  >\r
                    {l.label}\r
                    <svg\r
                      className="h-3 w-3 fill-none stroke-current stroke-[1.6] transition-transform duration-300 [stroke-linecap:round] [stroke-linejoin:round]"\r
                      viewBox="0 0 12 12"\r
                      aria-hidden="true"\r
                    >\r
                      <path d="M3 4.5l3 3 3-3" />\r
                    </svg>\r
                  </button>\r
                ) : (\r
                  <a\r
                    data-mn-link\r
                    className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border-0 bg-transparent px-3.5 font-[inherit] font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)] hover:text-[color:var(--mn-fg)]"\r
                    href={l.href || '#'}\r
                    onPointerEnter={(e) => e.pointerType !== 'touch' && release()}\r
                  >\r
                    {l.label}\r
                  </a>\r
                )}\r
              </li>\r
            ))}\r
          </ul>\r
          <div data-mn-end className="ml-auto flex flex-none items-center justify-end gap-1.5">\r
            {signInLabel && (\r
              <a\r
                data-mn-signin\r
                className="hidden whitespace-nowrap px-3 font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:text-[color:var(--mn-fg)]"\r
                href={signInHref}\r
              >\r
                {signInLabel}\r
              </a>\r
            )}\r
            {ctaLabel && (\r
              <a style={showCtaOnMobile === undefined ? undefined : {display: !compact || showCtaOnMobile ? 'inline-flex' : 'none'}}\r
                data-mn-cta=""\r
                className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[var(--mn-fg)] px-[18px] font-medium text-[color:var(--mn-bg)] no-underline transition-colors duration-200 hover:bg-[var(--mn-accent)] hover:text-[var(--cg-ink,#121210)]"\r
                href={ctaHref}\r
              >\r
                {ctaLabel}\r
              </a>\r
            )}\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              type="button"\r
              data-mn-burger\r
              className="relative h-10 w-10 cursor-pointer rounded-full border border-[color:var(--mn-line)] bg-transparent text-inherit [&>i]:absolute [&>i]:left-3 [&>i]:h-[1.5px] [&>i]:w-3.5 [&>i]:rounded-[1px] [&>i]:bg-current [&>i]:transition-transform [&>i]:duration-[350ms] [&>i]:ease-[cubic-bezier(.3,.7,.2,1)]"\r
              aria-label={mobile ? 'Close menu' : 'Open menu'}\r
              aria-expanded={mobile}\r
              data-on={mobile || undefined}\r
              onClick={() => setMobile((m) => !m)}\r
            >\r
              <i />\r
              <i />\r
            </button>\r
          </div>\r
        </nav>\r
\r
        {/* desktop dropdown */}\r
        <div\r
          data-mn-panel\r
          className="absolute left-[clamp(0px,2cqi,24px)] right-[clamp(0px,2cqi,24px)] top-[calc(100%+8px)]"\r
          data-show={(panel?.items && true) || undefined}\r
          onPointerEnter={() => clearTimeout(closeTimer.current)}\r
        >\r
          {panel?.items && (\r
            <div data-mn-mega className="mx-auto grid max-w-[860px] gap-2 rounded-3xl border border-[color:var(--mn-line)] bg-[var(--mn-card)] p-2" key={menu}>\r
              <ul className="m-0 grid list-none grid-cols-2 gap-0.5 p-0">\r
                {panel.items.map((s) => (\r
                  <li key={s.title}>\r
                    <a\r
                      className="group flex items-start gap-3 rounded-2xl p-3.5 text-inherit no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)]"\r
                      href={s.href || '#'}\r
                    >\r
                      <i\r
                        className="grid h-9 w-9 flex-none place-items-center rounded-[10px] border border-[color:var(--mn-line)] font-semibold not-italic transition-colors duration-200 group-hover:border-[color:var(--mn-accent)] group-hover:bg-[var(--mn-accent)] group-hover:text-[var(--cg-ink,#121210)]"\r
                        aria-hidden="true"\r
                      >\r
                        {s.title.charAt(0)}\r
                      </i>\r
                      <span className="grid gap-[3px]">\r
                        <b style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="font-semibold">{s.title}</b>\r
                        {s.text && <small className="text-[13px] leading-[1.4] text-[color:var(--mn-muted)]">{s.text}</small>}\r
                      </span>\r
                    </a>\r
                  </li>\r
                ))}\r
              </ul>\r
              {panel.featured && (\r
                <a\r
                  data-mn-featured\r
                  className="group flex min-h-[150px] flex-col justify-end gap-1.5 rounded-[18px] bg-[var(--mn-accent)] p-[18px] text-[var(--cg-ink,#121210)] no-underline"\r
                  href={panel.featured.href || '#'}\r
                >\r
                  <b>{panel.featured.title}</b>\r
                  {panel.featured.text && <small className="text-[13px] leading-[1.4] text-[rgba(18,18,16,.7)]">{panel.featured.text}</small>}\r
                  <span className="mt-2 text-lg transition-transform duration-[250ms] group-hover:translate-x-1" aria-hidden="true">\r
                    →\r
                  </span>\r
                </a>\r
              )}\r
            </div>\r
          )}\r
        </div>\r
\r
        {/* phone menu */}\r
        <div\r
          data-mn-sheet\r
          className="absolute left-3 right-3 top-[calc(100%+8px)] grid max-h-[min(70vh,560px)] gap-[18px] overflow-y-auto rounded-3xl border border-[color:var(--mn-line)] bg-[var(--mn-card)] p-5"\r
          data-show={mobile || undefined}\r
          inert={!mobile || undefined}\r
        >\r
          {links.map((l) => (\r
            <div key={l.label} className="grid gap-0.5 [&_a]:py-2 [&_a]:text-[17px] [&_a]:font-medium [&_a]:text-inherit [&_a]:no-underline">\r
              {l.items?.length ? (\r
                <>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--mn-muted)]">{l.label}</span>\r
                  {l.items.map((s) => (\r
                    <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={s.title} href={s.href || '#'} onClick={() => setMobile(false)}>\r
                      {s.title}\r
                    </a>\r
                  ))}\r
                </>\r
              ) : (\r
                <a href={l.href || '#'} onClick={() => setMobile(false)}>\r
                  {l.label}\r
                </a>\r
              )}\r
            </div>\r
          ))}\r
          {ctaLabel && showCtaOnMobile !== false && (\r
            <a\r
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-[var(--mn-fg)] px-[18px] text-[15px] font-medium text-[color:var(--mn-bg)] no-underline transition-colors duration-200 hover:bg-[var(--mn-accent)] hover:text-[var(--cg-ink,#121210)]"\r
              href={ctaHref}\r
            >\r
              {ctaLabel}\r
            </a>\r
          )}\r
        </div>\r
      </div>\r
    </header>\r
  );\r
}\r
`;export{e as default};