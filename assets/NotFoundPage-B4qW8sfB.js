var e=`import { useRef, type CSSProperties, type FormEvent, type PointerEvent } from 'react';\r
\r
const STYLES = \`[data-not-found-page]{--nf-bg:var(--cg-bg, #23104c);--nf-fg:var(--cg-fg, #fff7fb);--nf-muted:var(--cg-muted, rgba(236,232,223,0.62));--nf-line:var(--cg-border, rgba(236,232,223,0.14));--nf-soft:rgba(236,232,223,0.06);--nf-x:0;--nf-y:0}\r
[data-not-found-page][data-theme='light']{--nf-bg:var(--cg-bg, #f4f1ea);--nf-fg:var(--cg-fg, #121210);--nf-muted:var(--cg-muted, rgba(18,18,16,0.62));--nf-line:var(--cg-border, rgba(18,18,16,0.14));--nf-soft:rgba(18,18,16,0.05)}\r
[data-nf-digit][data-last]{animation-delay:0.12s}\r
@keyframes not-found-page-rise{from{opacity:0;transform:translateY(0.3em)}}\r
@keyframes not-found-page-draw{to{stroke-dashoffset:0}}\r
@keyframes not-found-page-orbit{to{transform:rotate(360deg)}}\r
[data-nf-search]:focus-within{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:2px;border-color:var(--cg-focus,var(--nf-fg))}\r
[data-nf-input]{font:inherit;font-size:16px}\r
[data-nf-input]:focus,[data-nf-input]:focus-visible{outline:none}\r
[data-nf-input]::placeholder{color:var(--nf-muted)}\r
[data-nf-go]{font:inherit;font-size:14px;font-weight:600}\r
[data-nf-go]:hover{background:var(--nf-line)}\r
[data-nf-go]:focus-visible{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:2px}\r
[data-nf-primary],[data-nf-secondary]{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;font-size:15px;font-weight:600;text-decoration:none;transition:transform 0.2s,background 0.2s}\r
[data-nf-primary] span{transition:transform 0.25s}\r
[data-nf-primary]:hover span{transform:translateX(-3px)}\r
[data-nf-secondary]:hover{background:var(--nf-soft)}\r
[data-nf-primary]:hover,[data-nf-secondary]:hover{transform:translateY(-2px)}\r
[data-nf-primary]:focus-visible,[data-nf-secondary]:focus-visible{outline:2px solid var(--nf-fg);outline-offset:3px}\r
[data-nf-link]:hover{text-decoration-color:var(--nf-accent)}\r
[data-nf-link]:focus-visible{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:3px;border-radius:4px}\r
@media (prefers-reduced-motion:reduce){[data-nf-digit],[data-nf-zero]{transform:none;animation:none;transition:none}[data-nf-o]{animation:none;stroke-dashoffset:0}[data-nf-moon-path]{animation:none}}\r
[data-not-found-page][data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(ellipse at bottom,#763599,transparent 75%)),var(--cg-decoration, radial-gradient(#ffa1dd66 1px,transparent 1.5px)); background-size: auto,26px 26px;}\`;\r
\r
export interface PageLink {\r
  label: string;\r
  href: string;\r
}\r
\r
/**\r
 * NotFoundPage — an animated "page not found" screen. A giant 404 whose zero\r
 * is a drawn ring with a small moon going round it, leaning gently toward\r
 * the cursor, then a search box, a way home and a few popular pages. Sizes\r
 * itself to its own width. Dark or light theme. Zero\r
 * dependencies.\r
 */\r
export interface NotFoundPageProps {\r
  /** The big number. Use 404, 410 or any code whose middle digit is 0. */\r
  code?: string;\r
  title?: string;\r
  text?: string;\r
  /** Shows a search box. */\r
  search?: boolean;\r
  searchPlaceholder?: string;\r
  /** Where the search box sends people, as ?q=... */\r
  searchAction?: string;\r
  /** Gets the search words instead of going to searchAction. */\r
  onSearch?: (query: string) => void;\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Popular pages shown under the buttons. Empty hides them. */\r
  links?: PageLink[];\r
  linksLabel?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the ring, moon and button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function NotFoundPage({\r
  code = '404',\r
  title = 'This page took a wrong turn.',\r
  text = 'It may have moved, or the link had a typo. Try a search, or head back home.',\r
  search = true,\r
  searchPlaceholder = 'Search the site',\r
  searchAction = '/search',\r
  onSearch,\r
  primaryLabel = 'Back to home',\r
  primaryHref = '/',\r
  secondaryLabel = 'Contact us',\r
  secondaryHref = '/contact',\r
  links = [\r
    { label: 'Pricing', href: '/pricing' },\r
    { label: 'Blog', href: '/blog' },\r
    { label: 'Help centre', href: '/help' },\r
    { label: 'Careers', href: '/careers' },\r
  ],\r
  linksLabel = 'Popular pages',\r
  height = '100svh',\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FF9BC0',\r
  className = '',\r
}: NotFoundPageProps) {\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [a, , b] = code.split('');\r
\r
  const lean = (e: PointerEvent<HTMLElement>) => {\r
    const el = rootRef.current;\r
    if (!el || e.pointerType === 'touch') return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--nf-x', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));\r
    el.style.setProperty('--nf-y', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));\r
  };\r
  const rest = () => {\r
    rootRef.current?.style.setProperty('--nf-x', '0');\r
    rootRef.current?.style.setProperty('--nf-y', '0');\r
  };\r
\r
  const submit = (e: FormEvent<HTMLFormElement>) => {\r
    if (!onSearch) return;\r
    e.preventDefault();\r
    const q = new FormData(e.currentTarget).get('q');\r
    onSearch(String(q ?? '').trim());\r
  };\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      data-not-found-page=""\r
      className={\`[container-type:inline-size] flex items-center bg-[var(--nf-bg)] text-[color:var(--nf-fg)] overflow-hidden \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--nf-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}\r
      onPointerMove={lean}\r
      onPointerLeave={rest}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="flex flex-col items-center w-full max-w-[760px] mx-auto p-[clamp(56px,8cqi,96px)_clamp(20px,5cqi,56px)] text-center">\r
        <p\r
          className="flex items-center justify-center gap-[0.04em] m-[0_0_clamp(16px,3cqi,28px)] [font-size:clamp(7rem,30cqi,15rem)] font-bold leading-[0.8] tracking-[-0.06em]">\r
          <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{\`Error \${code}\`}</span>\r
          <span\r
            data-nf-digit=""\r
            className="inline-block [transform:translate(calc(var(--nf-x)_*_-14px),calc(var(--nf-y)_*_-10px))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] [animation:not-found-page-rise_0.8s_cubic-bezier(0.2,0.8,0.2,1)_backwards]"\r
            aria-hidden="true"\r
          >\r
            {a}\r
          </span>\r
          <span\r
            data-nf-zero=""\r
            className="inline-block w-[0.7em] h-[0.82em] m-[0_0.02em] [transform:translate(calc(var(--nf-x)_*_18px),calc(var(--nf-y)_*_14px))_rotate(calc(var(--nf-x)_*_6deg))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"\r
            aria-hidden="true"\r
          >\r
            <svg viewBox="0 0 120 140" className="block w-full h-full [overflow:visible]">\r
              <ellipse className="fill-none [stroke:var(--nf-line)] [stroke-width:1.5] [stroke-dasharray:3_6]" cx="60" cy="70" rx="56" ry="66" />\r
              <ellipse\r
                data-nf-o=""\r
                className="fill-none [stroke:var(--nf-accent)] [stroke-width:16] [stroke-dasharray:260] [stroke-dashoffset:260] [animation:not-found-page-draw_1.1s_0.2s_cubic-bezier(0.6,0,0.2,1)_forwards]"\r
                cx="60"\r
                cy="70"\r
                rx="34"\r
                ry="46"\r
              />\r
              <g data-nf-moon-path="" className="[transform-origin:60px_70px] [animation:not-found-page-orbit_9s_linear_infinite]">\r
                <circle className="[fill:var(--nf-fg)]" cx="60" cy="4" r="7" />\r
              </g>\r
            </svg>\r
          </span>\r
          <span\r
            data-nf-digit=""\r
            className="inline-block [transform:translate(calc(var(--nf-x)_*_-14px),calc(var(--nf-y)_*_-10px))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] [animation:not-found-page-rise_0.8s_cubic-bezier(0.2,0.8,0.2,1)_backwards]"\r
            data-last=""\r
            aria-hidden="true"\r
          >\r
            {b}\r
          </span>\r
        </p>\r
\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[14em] m-0 [font-size:clamp(1.8rem,5cqi,3rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h1>\r
        {text && <p className="max-w-[30em] m-[16px_0_0] text-[color:var(--nf-muted)] [font-size:clamp(1rem,1.6cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
\r
        {search && (\r
          <form\r
            data-nf-search=""\r
            className="flex items-center gap-[6px] w-full max-w-[460px] mt-[28px] p-[6px_6px_6px_16px] [border:1px_solid_var(--nf-line)] rounded-full [transition:border-color_0.2s]"\r
            role="search"\r
            action={searchAction}\r
            method="get"\r
            onSubmit={submit}\r
          >\r
            <svg\r
              className="flex-none w-[18px] h-[18px] fill-none [stroke:var(--nf-muted)] [stroke-width:2] [stroke-linecap:round]"\r
              viewBox="0 0 24 24"\r
              aria-hidden="true"\r
            >\r
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4" />\r
            </svg>\r
            <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-nf-input=""\r
              className="flex-1 min-w-[0] p-[10px_6px] border-0 bg-transparent text-inherit [outline:2px_solid_transparent]"\r
              type="search"\r
              name="q"\r
              placeholder={searchPlaceholder}\r
              aria-label={searchPlaceholder}\r
            />\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-nf-go="" className="flex-none p-[10px_18px] border-0 rounded-full bg-[var(--nf-soft)] text-inherit cursor-pointer" type="submit">\r
              Search\r
            </button>\r
          </form>\r
        )}\r
\r
        <div className="flex flex-wrap justify-center gap-[12px] mt-[20px]">\r
          {primaryLabel && (\r
            <a data-nf-primary="" className="bg-[var(--nf-accent)] text-[var(--cg-ink,#121210)]" href={primaryHref}>\r
              <span aria-hidden="true">←</span>\r
              {primaryLabel}\r
            </a>\r
          )}\r
          {secondaryLabel && (\r
            <a data-nf-secondary="" className="[border:1px_solid_var(--nf-line)] text-inherit" href={secondaryHref}>\r
              {secondaryLabel}\r
            </a>\r
          )}\r
        </div>\r
\r
        {links.length > 0 && (\r
          <nav className="flex flex-col items-center gap-[12px] mt-[clamp(36px,6cqi,56px)]" aria-label={linksLabel}>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--nf-muted)]">{linksLabel}</span>\r
            <ul className="flex flex-wrap justify-center gap-[4px_20px] m-0 p-0 list-none">\r
              {links.map((l) => (\r
                <li key={l.href}>\r
                  <a\r
                    data-nf-link=""\r
                    className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--nf-line)] [text-underline-offset:5px] [transition:text-decoration-color_0.2s]"\r
                    href={l.href}\r
                  >\r
                    {l.label}\r
                  </a>\r
                </li>\r
              ))}\r
            </ul>\r
          </nav>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};