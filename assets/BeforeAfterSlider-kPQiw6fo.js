var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import './BeforeAfterSlider.css';

/**
 * BeforeAfterSlider — a redesign section. Drag the handle across one frame
 * to wipe between the old site and the new one. It sweeps once by itself
 * when it comes into view, and works with arrow keys too. Without your own
 * screenshots it draws a dated page and its redesign. A short list of what
 * changed sits underneath. Sizes itself to its own width. Dark or light
 * theme, flat colours. Zero dependencies.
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
    <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="before-after__old">
      <div className="before-after__old-banner">WELCOME TO HARBOUR DENTAL!!</div>
      <div className="before-after__old-links">
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Our Staff</u> | <u>Links</u> | <u>Contact</u>
      </div>
      <div className="before-after__old-body">
        <div className="before-after__old-photo">[ photo ]</div>
        <div className="before-after__old-copy">
          <p>
            Harbour Dental has been serving the community since 1998. We offer a wide range of services for the whole family. Please
            browse our website to learn more about our office.
          </p>
          <p className="before-after__old-call">Call now: (604) 555-0142 !!</p>
          <p>
            Office hours: Mon - Fri 9am - 5pm. Closed weekends and holidays. New patients welcome. Please bring your insurance card.
          </p>
        </div>
      </div>
      <div className="before-after__old-foot">Best viewed in Internet Explorer · Last updated 03/14/2011 · Visitors: 004213</div>
    </div>
  );
}

function NewPage() {
  return (
    <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="before-after__new">
      <div className="before-after__new-nav">
        <b>Harbour</b>
        <span>Care</span>
        <span>Team</span>
        <span>Prices</span>
        <em>Book a visit</em>
      </div>
      <div className="before-after__new-hero">
        <div className="before-after__new-copy">
          <span className="before-after__new-chip">4.9 ★ from 320 reviews</span>
          <strong>Dentistry that feels calm.</strong>
          <p>Book online in under a minute. Evening and Saturday visits.</p>
          <em>Book a visit</em>
        </div>
        <div className="before-after__new-art">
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
    <section id={id} data-mech="before-after-slider" className={\`before-after \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ba-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="before-after__inner">
        <header className="before-after__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="before-after__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="before-after__title">{title}</h2>
          {text && <p className="before-after__text">{text}</p>}
        </header>

        <div
          ref={frame}
          className="before-after__frame"
          data-dragging={dragging || undefined}
          style={{ '--pos': \`\${pos}%\` } as CSSProperties}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div className="before-after__layer">{after ? <img className="before-after__img" src={after} alt={afterLabel} draggable={false} /> : <NewPage />}</div>
          <div className="before-after__layer" data-before="">
            {before ? <img className="before-after__img" src={before} alt={beforeLabel} draggable={false} /> : <OldPage />}
          </div>
          <span data-m="cap" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="before-after__label" data-side="before" data-hide={pos < 14 || undefined}>
            {beforeLabel}
          </span>
          <span data-m="cap" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="before-after__label" data-side="after" data-hide={pos > 86 || undefined}>
            {afterLabel}
          </span>
          <div className="before-after__divider">
            <button data-m="grip knurl" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              type="button"
              className="before-after__handle"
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
          <ul className="before-after__changes">
            {changes.map((c) => (
              <li data-m="tag" key={c} className="before-after__change">
                <svg className="before-after__tick" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
`;export{e as default};