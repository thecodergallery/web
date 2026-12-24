var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='before-after-slider'] {
  --m-a: var(--ba-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='before-after-slider'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Grip: ridges for the thumb. */
[data-mech] [data-m~='grip'] {
  background-image: repeating-linear-gradient(90deg, transparent 0 3px, rgb(0 0 0 / 0.28) 3px 5px);
  background-position: center;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='before-after-slider'] [data-m~='knurl'] {
  border-radius: 10px;
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='before-after-slider'] [data-dragging] [data-m~='knurl'] {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-before-after]{--ba-bg:var(--cg-bg, #0b0b0c);--ba-fg:var(--cg-fg, #f4f4f5);--ba-muted:var(--cg-muted, #a3a3ab);--ba-line:var(--cg-border, #2f2f35)}
[data-before-after][data-theme='light']{--ba-bg:var(--cg-bg, #f0f0ef);--ba-fg:var(--cg-fg, #101011);--ba-muted:var(--cg-muted, #57575c);--ba-line:var(--cg-border, #d2d2d1)}
[data-ba-layer][data-before]{clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
[data-ba-label][data-side='before']{left:16px}
[data-ba-label][data-side='after']{right:16px}
[data-ba-label][data-hide]{opacity:0}
[data-ba-frame][data-dragging] [data-ba-handle]{transform:translate(-50%,-50%) scale(1.12)}
[data-ba-handle]:focus-visible{outline:2px solid var(--cg-focus,var(--cg-ink,#101011)); box-shadow:0 0 0 6px #fff;outline-offset:3px}
[data-ba-handle] svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
[data-ba-old]{font-family:'Times New Roman',Times,serif}
[data-ba-old-copy] p{margin:0 0 2.4cqi;line-height:1.3}
[data-ba-old-copy] [data-ba-old-call]{color:#cc0000;font-weight:700;font-size:4cqi;text-align:center}
[data-ba-new-nav] b{margin-right:auto;font-size:3.6cqi;letter-spacing:-0.03em}
[data-ba-new-nav] span{display:none;opacity:0.6}
[data-ba-new-nav] em,[data-ba-new-copy] em{padding:1.6cqi 3.4cqi;border-radius:10px;background:var(--ba-accent);color: var(--cg-on-accent, oklch(from var(--ba-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));font-style:normal;font-weight:600}
[data-ba-new-copy] strong{font-size:9cqi;font-weight:600;line-height:0.98;letter-spacing:-0.05em}
[data-ba-new-copy] p{max-width:24em;margin:0;opacity:0.65;font-size:3.2cqi;line-height:1.4}
[data-ba-new-copy] em{font-size:3cqi}
[data-ba-new-art] i{position:absolute;border-radius:50%;background:var(--cg-ink, #101011);opacity:0.12}
[data-ba-new-art] i:first-child{width:60%;aspect-ratio:1;right:-12%;bottom:-30%}
[data-ba-new-art] i:last-child{width:28%;aspect-ratio:1;left:10%;top:14%;opacity:0.2}
@container (min-width:640px){[data-ba-frame]{aspect-ratio:16 / 10}[data-ba-old]{font-size:1.7cqi}[data-ba-old-banner]{padding:2.2cqi;font-size:3.2cqi}[data-ba-old-links]{padding:0.9cqi;font-size:1.6cqi}[data-ba-old-body]{flex-direction:row;gap:2.4cqi;padding:2.4cqi 3cqi}[data-ba-old-photo]{flex:none;width:34%;height:20cqi}[data-ba-old-copy] p{margin-bottom:1.4cqi}[data-ba-old-copy] [data-ba-old-call]{font-size:2.4cqi}[data-ba-old-foot]{font-size:1.3cqi}[data-ba-new-nav]{gap:2.6cqi;padding:2.4cqi 3.4cqi;font-size:1.5cqi}[data-ba-new-nav] b{font-size:2cqi}[data-ba-new-nav] span{display:inline}[data-ba-new-nav] em,[data-ba-new-copy] em{padding:0.9cqi 2cqi}[data-ba-new-hero]{flex-direction:row;align-items:stretch;gap:3.4cqi;padding:2.4cqi 3.4cqi 3.4cqi}[data-ba-new-copy]{flex:1;justify-content:center;gap:1.8cqi}[data-ba-new-chip]{padding:0.6cqi 1.4cqi;font-size:1.3cqi}[data-ba-new-copy] strong{font-size:5.6cqi}[data-ba-new-copy] p{font-size:1.7cqi}[data-ba-new-copy] em{font-size:1.6cqi}[data-ba-new-art]{flex:0.9;border-radius:2cqi}}
@media (prefers-reduced-motion:reduce){[data-ba-handle],[data-ba-label]{transition:none}}\`;

/**
 * BeforeAfterSlider — a redesign section. Drag the handle across one frame
 * to wipe between the old site and the new one. It sweeps once by itself
 * when it comes into view, and works with arrow keys too. Without your own
 * screenshots it draws a dated page and its redesign. A short list of what
 * changed sits underneath. Sizes itself to its own width. Dark or light
 * theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface BeforeAfterSliderProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Screenshot of the old site. Without it a dated page is drawn. */
  before?: string;
  /** Screenshot of the new site. Without it the redesign is drawn. */
  after?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Where the handle starts, 0 to 100. */
  start?: number;
  /** Sweep the handle once when the section comes into view. */
  intro?: boolean;
  /** What changed, shown under the frame. Empty hides the list. */
  changes?: string[];
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the handle and the redesign. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

function OldPage() {
  return (
    <div data-ba-old="" className="h-full bg-[#ffffff] text-[#000000] [font-size:3.2cqi] overflow-hidden">
      <div data-ba-old-banner="" className="p-[4cqi_3cqi] bg-[#1f3f9a] text-[#ffff66] [font-size:5.4cqi] font-bold text-center">
        WELCOME TO HARBOUR DENTAL!!
      </div>
      <div data-ba-old-links="" className="p-[1.6cqi_2cqi] bg-[#c8c8c8] text-[#0000ee] [font-size:2.8cqi] text-center">
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Our Staff</u> | <u>Links</u> | <u>Contact</u>
      </div>
      <div data-ba-old-body="" className="flex flex-col gap-[3cqi] p-[4cqi]">
        <div data-ba-old-photo="" className="grid place-items-center h-[30cqi] [border:2px_dashed_#888888] bg-[#e5e5e5] text-[#666666]">
          [ photo ]
        </div>
        <div data-ba-old-copy="">
          <p>
            Harbour Dental has been serving the community since 1998. We offer a wide range of services for the whole family. Please browse our website to learn
            more about our office.
          </p>
          <p data-ba-old-call="">Call now: (604) 555-0142 !!</p>
          <p>Office hours: Mon - Fri 9am - 5pm. Closed weekends and holidays. New patients welcome. Please bring your insurance card.</p>
        </div>
      </div>
      <div data-ba-old-foot="" className="p-[2cqi] text-[#777777] [font-size:2.2cqi] text-center">
        Best viewed in Internet Explorer · Last updated 03/14/2011 · Visitors: 004213
      </div>
    </div>
  );
}

function NewPage() {
  return (
    <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="flex flex-col h-full bg-[#1b1b1f] text-[var(--cg-paper,#f4f4f5)] [font-family:inherit] overflow-hidden">
      <div data-ba-new-nav="" className="flex items-center gap-[4cqi] p-[4cqi_5cqi] [font-size:2.8cqi]">
        <b>Harbour</b>
        <span>Care</span>
        <span>Team</span>
        <span>Prices</span>
        <em>Book a visit</em>
      </div>
      <div data-ba-new-hero="" className="flex flex-1 flex-col gap-[6cqi] p-[4cqi_5cqi_6cqi]">
        <div data-ba-new-copy="" className="flex flex-col items-start gap-[3cqi]">
          <span data-ba-new-chip="" className="p-[1.2cqi_2.6cqi] [border:1px_solid_rgba(244,244,245,0.2)] rounded-[10px] [font-size:2.6cqi]">
            4.9 ★ from 320 reviews
          </span>
          <strong>Dentistry that feels calm.</strong>
          <p>Book online in under a minute. Evening and Saturday visits.</p>
          <em>Book a visit</em>
        </div>
        <div data-ba-new-art="" className="relative flex-1 min-h-[24cqi] rounded-[4cqi] bg-[var(--ba-accent)] overflow-hidden">
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSlider({
  eyebrow = 'Before and after',
  title = 'Same business. A new first impression.',
  text = 'Drag the handle to see how a dated clinic site became one that books patients by itself.',
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  start = 50,
  intro = true,
  changes = ['Online booking in two taps', 'Loads in 1.4s instead of 6.8s', 'Reviews and prices up front'],
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}: BeforeAfterSliderProps) {
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const finger = useRef<{ x: number; y: number } | null>(null);
  const [pos, setPos] = useState(clamp(start));
  const [dragging, setDragging] = useState(false);

  const [previous, remember] = useState(start);
  if (previous !== start) {
    remember(start);
    setPos(clamp(start));
  }

  useEffect(() => {
    const el = frame.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!el || !intro || motion.matches) return;
    let raf = 0;
    const from = clamp(start);
    const keys = [from, 78, 22, from];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e!.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 2600;
        const step = (now: number) => {
          if (touched.current || motion.matches) return;
          const t = Math.min(1, Math.max(0, (now - t0) / dur));
          const seg = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));
          const local = t * (keys.length - 1) - seg;
          const k = local < 0.5 ? 4 * local ** 3 : 1 - (-2 * local + 2) ** 3 / 2;
          setPos(keys[seg]! + (keys[seg + 1]! - keys[seg]!) * k);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [intro, start]);

  const moveTo = (x: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (r && r.width) setPos(clamp(((x - r.left) / r.width) * 100));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    touched.current = true;
    // A finger may be about to scroll the page: wait until it moves sideways, or taps.
    if (e.pointerType === 'touch') {
      finger.current = { x: e.clientX, y: e.clientY };
      return;
    }
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current !== null && Math.abs(e.clientX - finger.current.x) > 6) {
      finger.current = null;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
      moveTo(e.clientX);
    } else if (dragging) moveTo(e.clientX);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current && e.type === 'pointerup' && Math.abs(e.clientY - finger.current.y) < 6) moveTo(e.clientX);
    finger.current = null;
    setDragging(false);
  };
  const key = (e: KeyboardEvent<HTMLButtonElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };
    let next: number | null = null;
    if (e.key in steps) next = pos + steps[e.key]!;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = 100;
    if (next === null) return;
    e.preventDefault();
    touched.current = true;
    setPos(clamp(next));
  };

  return (
    <section id={id} data-mech="before-after-slider"
      data-before-after=""
      className={\`[container-type:inline-size] bg-[var(--ba-bg)] text-[color:var(--ba-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ba-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-col items-center gap-[18px] mb-[clamp(32px,5cqi,56px)] text-center">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--ba-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[14em] m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[30em] m-0 text-[color:var(--ba-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>

        <div
          ref={frame}
          data-ba-frame=""
          className="relative [container-type:inline-size] aspect-[4/5] [border:1px_solid_var(--ba-line)] rounded-[16px] overflow-hidden [cursor:ew-resize] select-none [touch-action:pan-y]"
          data-dragging={dragging || undefined}
          style={{ '--pos': \`\${pos}%\` } as CSSProperties}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div data-ba-layer="" className="absolute inset-0">
            {after ? (
              <img className="block w-full h-full object-cover [object-position:top] pointer-events-none" src={after} alt={afterLabel} draggable={false} />
            ) : (
              <NewPage />
            )}
          </div>
          <div data-ba-layer="" className="absolute inset-0" data-before="">
            {before ? (
              <img className="block w-full h-full object-cover [object-position:top] pointer-events-none" src={before} alt={beforeLabel} draggable={false} />
            ) : (
              <OldPage />
            )}
          </div>
          <span data-m="cap" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
            data-ba-label=""
            className="absolute bottom-[16px] p-[6px_12px] rounded-[10px] [background:rgba(16,16,17,0.72)] text-[var(--cg-paper,#f4f4f5)] [font-size:13px] pointer-events-none [transition:opacity_0.2s]"
            data-side="before"
            data-hide={pos < 14 || undefined}
          >
            {beforeLabel}
          </span>
          <span data-m="cap" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
            data-ba-label=""
            className="absolute bottom-[16px] p-[6px_12px] rounded-[10px] [background:rgba(16,16,17,0.72)] text-[var(--cg-paper,#f4f4f5)] [font-size:13px] pointer-events-none [transition:opacity_0.2s]"
            data-side="after"
            data-hide={pos > 86 || undefined}
          >
            {afterLabel}
          </span>
          <div className="absolute top-[0] bottom-[0] left-[var(--pos)] w-[2px] ml-[-1px] bg-[var(--ba-accent)]">
            <button data-m="grip knurl" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              type="button"
              data-ba-handle=""
              className="absolute top-[50%] left-[50%] grid place-items-center w-[48px] h-[48px] p-0 border-0 rounded-full bg-[var(--ba-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--ba-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [cursor:ew-resize] [transform:translate(-50%,-50%)] [transition:transform_0.2s]"
              role="slider"
              onFocus={() => { touched.current = true; }}
              aria-label={\`\${beforeLabel} and \${afterLabel}\`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              aria-valuetext={\`\${Math.round(pos)}% \${beforeLabel.toLowerCase()}\`}
              onKeyDown={key}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {changes.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-[10px_28px] m-[28px_0_0] p-0 list-none">
            {changes.map((c) => (
              <li data-m="tag" key={c} className="flex items-center gap-[10px] [font-size:15px]">
                <svg
                  className="flex-none w-[22px] h-[22px] p-[3px] rounded-full bg-[var(--ba-accent)] fill-none [stroke:var(--cg-ink,#101011)] [stroke-width:2.4] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};