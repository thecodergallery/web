var e=`import { useEffect, useRef, useState } from 'react';\r
import './HoverPreviewList.css';\r
\r
/**\r
 * HoverPreviewList — a big typographic list of projects or articles. Pointing\r
 * at a row floats its preview image beside the cursor, following with a soft\r
 * lag and a little tilt; keyboard focus shows it beside the focused row. The\r
 * preview always stays inside the viewport and flips side near the edges. On\r
 * touch screens the images sit inline in each row instead.\r
 */\r
\r
/* ---- Sample artwork: abstract posters drawn here as SVG. ---- */\r
const poster = (kind, bg, a, b) => {\r
  let art = '';\r
  if (kind === 0)\r
    for (let i = 6; i > 0; i--) art += \`<circle cx="300" cy="250" r="\${i * 34}" fill="\${i % 2 ? a : b}"/>\`;\r
  if (kind === 1)\r
    for (let i = -6; i < 12; i++)\r
      art += \`<path d="M\${i * 60} 450 L\${i * 60 + 300} 0 L\${i * 60 + 330} 0 L\${i * 60 + 30} 450Z" fill="\${i % 3 ? a : b}"/>\`;\r
  if (kind === 2)\r
    for (let i = 0; i < 7; i++)\r
      art += \`<path d="M-20 \${90 + i * 48} C 120 \${40 + i * 48}, 220 \${150 + i * 48}, 330 \${90 + i * 48} S 520 \${40 + i * 48}, 640 \${100 + i * 48}" stroke="\${i % 2 ? a : b}" stroke-width="16" fill="none" stroke-linecap="round"/>\`;\r
  if (kind === 3)\r
    for (let y = 0; y < 6; y++)\r
      for (let x = 0; x < 9; x++)\r
        art += \`<circle cx="\${50 + x * 63}" cy="\${50 + y * 70}" r="\${6 + ((x + y * 2) % 5) * 5}" fill="\${(x + y) % 4 ? a : b}"/>\`;\r
  if (kind === 4)\r
    for (let i = 0; i < 4; i++)\r
      art += \`<path d="M\${40 + i * 135} 450 V\${250 - (i % 2) * 70} a60 60 0 0 1 120 0 V450Z" fill="\${i % 2 ? a : b}"/>\`;\r
  if (kind === 5)\r
    art = \`<circle cx="210" cy="260" r="170" fill="\${a}"/><rect x="330" y="80" width="200" height="200" fill="\${b}"/><circle cx="430" cy="360" r="40" fill="\${bg}" stroke="\${a}" stroke-width="12"/>\`;\r
  return (\r
    'data:image/svg+xml,' +\r
    encodeURIComponent(\r
      \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="\${bg}"/>\${art}</svg>\`,\r
    )\r
  );\r
};\r
/** Sample data: replace with your own work. */\r
const SAMPLE_ITEMS = [\r
  {\r
    title: 'Harbour lights after dark',\r
    meta: 'Photography · 2026',\r
    href: '#sample-project-1',\r
    image: poster(0, '#1d2416', '#cdf24b', '#f4f1e4'),\r
  },\r
  {\r
    title: 'A calmer way to check out',\r
    meta: 'Product design · 2025',\r
    href: '#sample-project-2',\r
    image: poster(1, '#f4f1e4', '#2d3a1c', '#e86a4f'),\r
  },\r
  {\r
    title: 'Field notes on colour',\r
    meta: 'Editorial · 2025',\r
    href: '#sample-project-3',\r
    image: poster(2, '#16233a', '#7fd1c7', '#f2c14e'),\r
  },\r
  {\r
    title: 'Type that moves with you',\r
    meta: 'Motion · 2024',\r
    href: '#sample-project-4',\r
    image: poster(3, '#ece6da', '#1b1b1b', '#e2483d'),\r
  },\r
  {\r
    title: 'Small rooms, a lot of light',\r
    meta: 'Interiors · 2024',\r
    href: '#sample-project-5',\r
    image: poster(4, '#2a1f3d', '#f0c6a8', '#9f8cff'),\r
  },\r
  {\r
    title: 'The long way round',\r
    meta: 'Short film · 2023',\r
    href: '#sample-project-6',\r
    image: poster(5, '#0f2b26', '#ffb74a', '#e9efe0'),\r
  },\r
];\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const TOUCH = '(hover: none), (pointer: coarse)';\r
const GAP = 22;\r
const EDGE = 8;\r
const clamp = (v, lo, hi) => Math.min(Math.max(lo, hi), Math.max(lo, v));\r
const pad = (n, total) => String(n).padStart(String(total).length < 2 ? 2 : String(total).length, '0');\r
\r
/** @param {Record<string, any>} props */\r
export default function HoverPreviewList({\r
  items = SAMPLE_ITEMS,\r
  eyebrow = 'Selected work · sample data',\r
  heading = 'Recent projects',\r
  previewWidth = 300,\r
  lag = 0.5,\r
  emptyText = 'No projects to show yet.',\r
  onSelect,\r
  theme = 'dark',\r
  accent = '#CDF24B',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const [active, setActive] = useState(-1);\r
  const rootRef = useRef(null);\r
  const listRef = useRef(null);\r
  const previewRef = useRef(null);\r
  const ctl = useRef(null);\r
  const follow = lag <= 0 ? 1 : 0.4 - 0.32 * clamp(lag, 0, 1);\r
  const followRef = useRef(follow);\r
\r
  useEffect(() => {\r
    followRef.current = follow;\r
  }, [follow]);\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const preview = previewRef.current;\r
    if (!root || !preview) return undefined;\r
    const motion = window.matchMedia(MOTION);\r
    const touch = window.matchMedia(TOUCH);\r
    // Preview state in viewport px: target (t) and drawn (c).\r
    const s = { show: false, focusMode: false, row: null, mx: 0, my: 0, tx: 0, ty: 0, cx: 0, cy: 0, tilt: 0 };\r
    let raf = 0;\r
\r
    const rowOf = (target) => {\r
      const el = target instanceof Element ? target.closest('[data-i]') : null;\r
      return el && listRef.current?.contains(el) ? el : null;\r
    };\r
    const place = () => {\r
      const w = preview.offsetWidth;\r
      const h = preview.offsetHeight;\r
      const vw = document.documentElement.clientWidth;\r
      const vh = document.documentElement.clientHeight;\r
      let x;\r
      let y;\r
      if (s.focusMode && s.row) {\r
        // Beside the end of the focused title; under (or over) the row when there is no room.\r
        const r = s.row.getBoundingClientRect();\r
        const t = s.row.querySelector('[data-title]')?.getBoundingClientRect() ?? r;\r
        x = t.right + GAP;\r
        y = r.top + r.height / 2 - h / 2;\r
        if (x + w > vw - EDGE) {\r
          x = r.right - w;\r
          y = r.bottom + GAP / 2;\r
          if (y + h > vh - EDGE) y = r.top - h - GAP / 2;\r
        }\r
      } else {\r
        // Below right of the cursor; flips left or up near the right or bottom edge.\r
        x = s.mx + GAP;\r
        y = s.my + GAP;\r
        if (x + w > vw - EDGE) x = s.mx - GAP - w;\r
        if (y + h > vh - EDGE) y = s.my - GAP - h;\r
      }\r
      s.tx = clamp(x, EDGE, vw - w - EDGE);\r
      s.ty = clamp(y, EDGE, vh - h - EDGE);\r
    };\r
    const write = () => {\r
      const r = root.getBoundingClientRect();\r
      preview.style.setProperty('--hpl-x', (s.cx - r.left - root.clientLeft).toFixed(1) + 'px');\r
      preview.style.setProperty('--hpl-y', (s.cy - r.top - root.clientTop).toFixed(1) + 'px');\r
      preview.style.setProperty('--hpl-tilt', s.tilt.toFixed(2) + 'deg');\r
    };\r
    const tick = () => {\r
      raf = 0;\r
      if (!s.show) return;\r
      const still = motion.matches;\r
      const k = still ? 1 : followRef.current;\r
      const dx = s.tx - s.cx;\r
      s.cx += dx * k;\r
      s.cy += (s.ty - s.cy) * k;\r
      const lean = still ? 0 : clamp(dx * 0.05, -7, 7);\r
      s.tilt += (lean - s.tilt) * 0.25;\r
      const done = Math.abs(s.tx - s.cx) < 0.3 && Math.abs(s.ty - s.cy) < 0.3 && Math.abs(s.tilt) < 0.05;\r
      if (done) {\r
        s.cx = s.tx;\r
        s.cy = s.ty;\r
        s.tilt = 0;\r
      }\r
      write();\r
      if (!done) raf = requestAnimationFrame(tick);\r
    };\r
    const kick = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
    const show = (i) => {\r
      setActive(i);\r
      place();\r
      if (!s.show) {\r
        // Appear in place: never fly in from an old position.\r
        s.cx = s.tx;\r
        s.cy = s.ty;\r
        s.tilt = 0;\r
        s.show = true;\r
        write();\r
        preview.dataset['show'] = '';\r
        root.dataset['previewing'] = '';\r
      } else kick();\r
    };\r
    const hide = () => {\r
      const was = s.show;\r
      s.show = false;\r
      s.row = null;\r
      cancelAnimationFrame(raf);\r
      raf = 0;\r
      delete preview.dataset['show'];\r
      delete root.dataset['previewing'];\r
      return was;\r
    };\r
\r
    ctl.current = {\r
      pointer(type, x, y, target) {\r
        if (type === 'touch' || touch.matches) return;\r
        const row = rowOf(target);\r
        if (!row) return;\r
        s.focusMode = false;\r
        s.row = row;\r
        s.mx = x;\r
        s.my = y;\r
        show(Number(row.dataset['i']));\r
      },\r
      leave() {\r
        if (!s.focusMode) hide();\r
      },\r
      focus(target) {\r
        const row = rowOf(target);\r
        if (!row || touch.matches || !row.matches(':focus-visible')) return;\r
        s.focusMode = true;\r
        s.row = row;\r
        show(Number(row.dataset['i']));\r
      },\r
      hide,\r
    };\r
\r
    const onScroll = () => {\r
      if (!s.show) return;\r
      if (!s.focusMode) {\r
        // The list moved under a still cursor: preview whichever row is there now.\r
        const row = rowOf(document.elementFromPoint(s.mx, s.my));\r
        if (!row) {\r
          hide();\r
          return;\r
        }\r
        s.row = row;\r
        setActive(Number(row.dataset['i']));\r
      }\r
      place();\r
      s.cx = s.tx;\r
      s.cy = s.ty;\r
      write();\r
    };\r
    const onResize = () => {\r
      if (s.show) onScroll();\r
      else for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);\r
    };\r
    const onTouchMode = () => {\r
      if (touch.matches) hide();\r
    };\r
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });\r
    window.addEventListener('resize', onResize, { passive: true });\r
    window.addEventListener('blur', hide);\r
    touch.addEventListener('change', onTouchMode);\r
\r
    return () => {\r
      hide();\r
      ctl.current = null;\r
      window.removeEventListener('scroll', onScroll, { capture: true });\r
      window.removeEventListener('resize', onResize);\r
      window.removeEventListener('blur', hide);\r
      touch.removeEventListener('change', onTouchMode);\r
      for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);\r
    };\r
  }, []);\r
\r
  const onMove = (e) => ctl.current?.pointer(e.pointerType, e.clientX, e.clientY, e.target);\r
  const onLeave = (e) => {\r
    if (e.pointerType !== 'touch') ctl.current?.leave();\r
  };\r
  const onFocus = (e) => ctl.current?.focus(e.target);\r
  const onBlur = (e) => {\r
    if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) ctl.current?.hide();\r
  };\r
  const onKey = (e) => {\r
    // Escape dismisses the preview (it comes back on the next move or focus).\r
    if (e.key === 'Escape' && ctl.current?.hide()) e.stopPropagation();\r
  };\r
\r
  const current = active >= 0 ? items[active] : undefined;\r
  const total = items.length;\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={'cg-hpl ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={{ '--hpl-accent-prop': accent, '--hpl-w': \`\${Math.max(120, previewWidth)}px\` }}\r
    >\r
      {(eyebrow || heading) && (\r
        <header className="cg-hpl__head">\r
          {eyebrow && <p className="cg-hpl__eyebrow">{eyebrow}</p>}\r
          {heading && <h2 className="cg-hpl__heading">{heading}</h2>}\r
        </header>\r
      )}\r
      {total > 0 ? (\r
        <ul\r
          ref={listRef}\r
          className="cg-hpl__list"\r
          onPointerMove={onMove}\r
          onPointerLeave={onLeave}\r
          onFocus={onFocus}\r
          onBlur={onBlur}\r
          onKeyDown={onKey}\r
        >\r
          {items.map((item, i) => {\r
            const inner = (\r
              <>\r
                <span className="cg-hpl__num" aria-hidden="true">\r
                  {pad(i + 1, total)}\r
                </span>\r
                <span className="cg-hpl__title" data-title="">\r
                  {item.title}\r
                </span>\r
                {item.meta && <span className="cg-hpl__meta">{item.meta}</span>}\r
                <span className="cg-hpl__thumb" aria-hidden="true">\r
                  {item.image ? (\r
                    <img className="cg-hpl__thumbimg" src={item.image} alt="" loading="lazy" decoding="async" />\r
                  ) : (\r
                    <span className="cg-hpl__mono">{item.title.trim().charAt(0)}</span>\r
                  )}\r
                </span>\r
                <svg className="cg-hpl__arrow" viewBox="0 0 24 24" aria-hidden="true">\r
                  <path d="M5 12h13M13 6l6 6-6 6" />\r
                </svg>\r
              </>\r
            );\r
            return (\r
              <li key={i} className="cg-hpl__item">\r
                {item.href ? (\r
                  <a className="cg-hpl__row" href={item.href} data-i={i} onClick={() => onSelect?.(item, i)}>\r
                    {inner}\r
                  </a>\r
                ) : (\r
                  <button type="button" className="cg-hpl__row" data-i={i} onClick={() => onSelect?.(item, i)}>\r
                    {inner}\r
                  </button>\r
                )}\r
              </li>\r
            );\r
          })}\r
        </ul>\r
      ) : (\r
        <p className="cg-hpl__empty">{emptyText}</p>\r
      )}\r
      <div ref={previewRef} className="cg-hpl__preview" aria-hidden="true">\r
        <div className="cg-hpl__card">\r
          {current &&\r
            (current.image ? (\r
              <img key={active} className="cg-hpl__pimg" src={current.image} alt="" decoding="async" />\r
            ) : (\r
              <span key={active} className="cg-hpl__mono cg-hpl__pmono">\r
                {current.title.trim().charAt(0)}\r
              </span>\r
            ))}\r
          {current && (\r
            <span className="cg-hpl__chip">\r
              {pad(active + 1, total)}\r
              {current.meta ? ' · ' + current.meta : ''}\r
            </span>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};