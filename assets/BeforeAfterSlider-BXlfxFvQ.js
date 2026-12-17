var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';\r
\r
const STYLES = \`[data-before-after]{--ba-bg:var(--cg-bg, #121210);--ba-fg:var(--cg-fg, #ece8df);--ba-muted:var(--cg-muted, rgba(236,232,223,0.62));--ba-line:var(--cg-border, rgba(236,232,223,0.14))}\r
[data-before-after][data-theme='light']{--ba-bg:var(--cg-bg, #f4f1ea);--ba-fg:var(--cg-fg, #121210);--ba-muted:var(--cg-muted, rgba(18,18,16,0.62));--ba-line:var(--cg-border, rgba(18,18,16,0.12))}\r
[data-ba-layer][data-before]{clip-path:inset(0 calc(100% - var(--pos)) 0 0)}\r
[data-ba-label][data-side='before']{left:16px}\r
[data-ba-label][data-side='after']{right:16px}\r
[data-ba-label][data-hide]{opacity:0}\r
[data-ba-frame][data-dragging] [data-ba-handle]{transform:translate(-50%,-50%) scale(1.12)}\r
[data-ba-handle]:focus-visible{outline:2px solid var(--cg-focus,var(--cg-ink,#121210)); box-shadow:0 0 0 6px #fff;outline-offset:3px}\r
[data-ba-handle] svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\r
[data-ba-old]{font-family:'Times New Roman',Times,serif}\r
[data-ba-old-copy] p{margin:0 0 2.4cqi;line-height:1.3}\r
[data-ba-old-copy] [data-ba-old-call]{color:#cc0000;font-weight:700;font-size:4cqi;text-align:center}\r
[data-ba-new-nav] b{margin-right:auto;font-size:3.6cqi;letter-spacing:-0.03em}\r
[data-ba-new-nav] span{display:none;opacity:0.6}\r
[data-ba-new-nav] em,[data-ba-new-copy] em{padding:1.6cqi 3.4cqi;border-radius:999px;background:var(--ba-accent);color:var(--cg-ink, #121210);font-style:normal;font-weight:600}\r
[data-ba-new-copy] strong{font-size:9cqi;font-weight:600;line-height:0.98;letter-spacing:-0.05em}\r
[data-ba-new-copy] p{max-width:24em;margin:0;opacity:0.65;font-size:3.2cqi;line-height:1.4}\r
[data-ba-new-copy] em{font-size:3cqi}\r
[data-ba-new-art] i{position:absolute;border-radius:50%;background:var(--cg-ink, #121210);opacity:0.12}\r
[data-ba-new-art] i:first-child{width:60%;aspect-ratio:1;right:-12%;bottom:-30%}\r
[data-ba-new-art] i:last-child{width:28%;aspect-ratio:1;left:10%;top:14%;opacity:0.2}\r
@container (min-width:640px){[data-ba-frame]{aspect-ratio:16 / 10}[data-ba-old]{font-size:1.7cqi}[data-ba-old-banner]{padding:2.2cqi;font-size:3.2cqi}[data-ba-old-links]{padding:0.9cqi;font-size:1.6cqi}[data-ba-old-body]{flex-direction:row;gap:2.4cqi;padding:2.4cqi 3cqi}[data-ba-old-photo]{flex:none;width:34%;height:20cqi}[data-ba-old-copy] p{margin-bottom:1.4cqi}[data-ba-old-copy] [data-ba-old-call]{font-size:2.4cqi}[data-ba-old-foot]{font-size:1.3cqi}[data-ba-new-nav]{gap:2.6cqi;padding:2.4cqi 3.4cqi;font-size:1.5cqi}[data-ba-new-nav] b{font-size:2cqi}[data-ba-new-nav] span{display:inline}[data-ba-new-nav] em,[data-ba-new-copy] em{padding:0.9cqi 2cqi}[data-ba-new-hero]{flex-direction:row;align-items:stretch;gap:3.4cqi;padding:2.4cqi 3.4cqi 3.4cqi}[data-ba-new-copy]{flex:1;justify-content:center;gap:1.8cqi}[data-ba-new-chip]{padding:0.6cqi 1.4cqi;font-size:1.3cqi}[data-ba-new-copy] strong{font-size:5.6cqi}[data-ba-new-copy] p{font-size:1.7cqi}[data-ba-new-copy] em{font-size:1.6cqi}[data-ba-new-art]{flex:0.9;border-radius:2cqi}}\r
@media (prefers-reduced-motion:reduce){[data-ba-handle],[data-ba-label]{transition:none}}\`;\r
\r
/**\r
 * BeforeAfterSlider — a redesign section. Drag the handle across one frame\r
 * to wipe between the old site and the new one. It sweeps once by itself\r
 * when it comes into view, and works with arrow keys too. Without your own\r
 * screenshots it draws a dated page and its redesign. A short list of what\r
 * changed sits underneath. Sizes itself to its own width. Dark or light\r
 * theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface BeforeAfterSliderProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Screenshot of the old site. Without it a dated page is drawn. */\r
  before?: string;\r
  /** Screenshot of the new site. Without it the redesign is drawn. */\r
  after?: string;\r
  beforeLabel?: string;\r
  afterLabel?: string;\r
  /** Where the handle starts, 0 to 100. */\r
  start?: number;\r
  /** Sweep the handle once when the section comes into view. */\r
  intro?: boolean;\r
  /** What changed, shown under the frame. Empty hides the list. */\r
  changes?: string[];\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the handle and the redesign. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const clamp = (n: number) => Math.min(100, Math.max(0, n));\r
\r
function OldPage() {\r
  return (\r
    <div data-ba-old="" className="h-full bg-[#ffffff] text-[#000000] [font-size:3.2cqi] overflow-hidden">\r
      <div data-ba-old-banner="" className="p-[4cqi_3cqi] bg-[#1f3f9a] text-[#ffff66] [font-size:5.4cqi] font-bold text-center">\r
        WELCOME TO HARBOUR DENTAL!!\r
      </div>\r
      <div data-ba-old-links="" className="p-[1.6cqi_2cqi] bg-[#c8c8c8] text-[#0000ee] [font-size:2.8cqi] text-center">\r
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Our Staff</u> | <u>Links</u> | <u>Contact</u>\r
      </div>\r
      <div data-ba-old-body="" className="flex flex-col gap-[3cqi] p-[4cqi]">\r
        <div data-ba-old-photo="" className="grid place-items-center h-[30cqi] [border:2px_dashed_#888888] bg-[#e5e5e5] text-[#666666]">\r
          [ photo ]\r
        </div>\r
        <div data-ba-old-copy="">\r
          <p>\r
            Harbour Dental has been serving the community since 1998. We offer a wide range of services for the whole family. Please browse our website to learn\r
            more about our office.\r
          </p>\r
          <p data-ba-old-call="">Call now: (604) 555-0142 !!</p>\r
          <p>Office hours: Mon - Fri 9am - 5pm. Closed weekends and holidays. New patients welcome. Please bring your insurance card.</p>\r
        </div>\r
      </div>\r
      <div data-ba-old-foot="" className="p-[2cqi] text-[#777777] [font-size:2.2cqi] text-center">\r
        Best viewed in Internet Explorer · Last updated 03/14/2011 · Visitors: 004213\r
      </div>\r
    </div>\r
  );\r
}\r
\r
function NewPage() {\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex flex-col h-full bg-[#1b1b18] text-[var(--cg-paper,#ece8df)] [font-family:inherit] overflow-hidden">\r
      <div data-ba-new-nav="" className="flex items-center gap-[4cqi] p-[4cqi_5cqi] [font-size:2.8cqi]">\r
        <b>Harbour</b>\r
        <span>Care</span>\r
        <span>Team</span>\r
        <span>Prices</span>\r
        <em>Book a visit</em>\r
      </div>\r
      <div data-ba-new-hero="" className="flex flex-1 flex-col gap-[6cqi] p-[4cqi_5cqi_6cqi]">\r
        <div data-ba-new-copy="" className="flex flex-col items-start gap-[3cqi]">\r
          <span data-ba-new-chip="" className="p-[1.2cqi_2.6cqi] [border:1px_solid_rgba(236,232,223,0.2)] rounded-full [font-size:2.6cqi]">\r
            4.9 ★ from 320 reviews\r
          </span>\r
          <strong>Dentistry that feels calm.</strong>\r
          <p>Book online in under a minute. Evening and Saturday visits.</p>\r
          <em>Book a visit</em>\r
        </div>\r
        <div data-ba-new-art="" className="relative flex-1 min-h-[24cqi] rounded-[4cqi] bg-[var(--ba-accent)] overflow-hidden">\r
          <i />\r
          <i />\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
export default function BeforeAfterSlider({\r
  eyebrow = 'Before and after',\r
  title = 'Same business. A new first impression.',\r
  text = 'Drag the handle to see how a dated clinic site became one that books patients by itself.',\r
  before,\r
  after,\r
  beforeLabel = 'Before',\r
  afterLabel = 'After',\r
  start = 50,\r
  intro = true,\r
  changes = ['Online booking in two taps', 'Loads in 1.4s instead of 6.8s', 'Reviews and prices up front'],\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: BeforeAfterSliderProps) {\r
  const frame = useRef<HTMLDivElement>(null);\r
  const touched = useRef(false);\r
  const [pos, setPos] = useState(clamp(start));\r
  const [dragging, setDragging] = useState(false);\r
\r
  const [previous, remember] = useState(start);\r
  if (previous !== start) {\r
    remember(start);\r
    setPos(clamp(start));\r
  }\r
\r
  useEffect(() => {\r
    const el = frame.current;\r
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    if (!el || !intro || motion.matches) return;\r
    let raf = 0;\r
    const from = clamp(start);\r
    const keys = [from, 78, 22, from];\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        const t0 = performance.now();\r
        const dur = 2600;\r
        const step = (now: number) => {\r
          if (touched.current || motion.matches) return;\r
          const t = Math.min(1, Math.max(0, (now - t0) / dur));\r
          const seg = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));\r
          const local = t * (keys.length - 1) - seg;\r
          const k = local < 0.5 ? 4 * local ** 3 : 1 - (-2 * local + 2) ** 3 / 2;\r
          setPos(keys[seg]! + (keys[seg + 1]! - keys[seg]!) * k);\r
          if (t < 1) raf = requestAnimationFrame(step);\r
        };\r
        raf = requestAnimationFrame(step);\r
      },\r
      { threshold: 0.5 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [intro, start]);\r
\r
  const moveTo = (x: number) => {\r
    const r = frame.current?.getBoundingClientRect();\r
    if (r && r.width) setPos(clamp(((x - r.left) / r.width) * 100));\r
  };\r
  const down = (e: PointerEvent<HTMLDivElement>) => {\r
    touched.current = true;\r
    setDragging(true);\r
    e.currentTarget.setPointerCapture(e.pointerId);\r
    moveTo(e.clientX);\r
  };\r
  const move = (e: PointerEvent<HTMLDivElement>) => {\r
    if (dragging) moveTo(e.clientX);\r
  };\r
  const up = () => setDragging(false);\r
  const key = (e: KeyboardEvent<HTMLButtonElement>) => {\r
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };\r
    let next: number | null = null;\r
    if (e.key in steps) next = pos + steps[e.key]!;\r
    if (e.key === 'Home') next = 0;\r
    if (e.key === 'End') next = 100;\r
    if (next === null) return;\r
    e.preventDefault();\r
    touched.current = true;\r
    setPos(clamp(next));\r
  };\r
\r
  return (\r
    <section\r
      data-before-after=""\r
      className={\`[container-type:inline-size] bg-[var(--ba-bg)] text-[color:var(--ba-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ba-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-center gap-[18px] mb-[clamp(32px,5cqi,56px)] text-center">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--ba-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[14em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[30em] m-0 text-[color:var(--ba-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
\r
        <div\r
          ref={frame}\r
          data-ba-frame=""\r
          className="relative [container-type:inline-size] aspect-[4/5] [border:1px_solid_var(--ba-line)] rounded-[24px] overflow-hidden [cursor:ew-resize] select-none [touch-action:pan-y]"\r
          data-dragging={dragging || undefined}\r
          style={{ '--pos': \`\${pos}%\` } as CSSProperties}\r
          onPointerDown={down}\r
          onPointerMove={move}\r
          onPointerUp={up}\r
          onPointerCancel={up}\r
        >\r
          <div data-ba-layer="" className="absolute inset-0">\r
            {after ? (\r
              <img className="block w-full h-full object-cover [object-position:top] pointer-events-none" src={after} alt={afterLabel} draggable={false} />\r
            ) : (\r
              <NewPage />\r
            )}\r
          </div>\r
          <div data-ba-layer="" className="absolute inset-0" data-before="">\r
            {before ? (\r
              <img className="block w-full h-full object-cover [object-position:top] pointer-events-none" src={before} alt={beforeLabel} draggable={false} />\r
            ) : (\r
              <OldPage />\r
            )}\r
          </div>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-ba-label=""\r
            className="absolute bottom-[16px] p-[6px_12px] rounded-full [background:rgba(18,18,16,0.72)] text-[var(--cg-paper,#ece8df)] font-mono [font-size:11px] tracking-[0.12em] uppercase pointer-events-none [transition:opacity_0.2s]"\r
            data-side="before"\r
            data-hide={pos < 14 || undefined}\r
          >\r
            {beforeLabel}\r
          </span>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-ba-label=""\r
            className="absolute bottom-[16px] p-[6px_12px] rounded-full [background:rgba(18,18,16,0.72)] text-[var(--cg-paper,#ece8df)] font-mono [font-size:11px] tracking-[0.12em] uppercase pointer-events-none [transition:opacity_0.2s]"\r
            data-side="after"\r
            data-hide={pos > 86 || undefined}\r
          >\r
            {afterLabel}\r
          </span>\r
          <div className="absolute top-[0] bottom-[0] left-[var(--pos)] w-[2px] ml-[-1px] bg-[var(--ba-accent)]">\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              type="button"\r
              data-ba-handle=""\r
              className="absolute top-[50%] left-[50%] grid place-items-center w-[48px] h-[48px] p-0 border-0 rounded-full bg-[var(--ba-accent)] text-[var(--cg-ink,#121210)] [cursor:ew-resize] [transform:translate(-50%,-50%)] [transition:transform_0.2s]"\r
              role="slider"\r
              onFocus={() => { touched.current = true; }}\r
              aria-label={\`\${beforeLabel} and \${afterLabel}\`}\r
              aria-valuemin={0}\r
              aria-valuemax={100}\r
              aria-valuenow={Math.round(pos)}\r
              aria-valuetext={\`\${Math.round(pos)}% \${beforeLabel.toLowerCase()}\`}\r
              onKeyDown={key}\r
            >\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />\r
              </svg>\r
            </button>\r
          </div>\r
        </div>\r
\r
        {changes.length > 0 && (\r
          <ul className="flex flex-wrap justify-center gap-[10px_28px] m-[28px_0_0] p-0 list-none">\r
            {changes.map((c) => (\r
              <li key={c} className="flex items-center gap-[10px] [font-size:15px]">\r
                <svg\r
                  className="flex-none w-[22px] h-[22px] p-[3px] rounded-full bg-[var(--ba-accent)] fill-none [stroke:var(--cg-ink,#121210)] [stroke-width:2.4] [stroke-linecap:round] [stroke-linejoin:round]"\r
                  viewBox="0 0 24 24"\r
                  aria-hidden="true"\r
                >\r
                  <path d="M5 12.5l4.5 4.5L19 7.5" />\r
                </svg>\r
                {c}\r
              </li>\r
            ))}\r
          </ul>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};