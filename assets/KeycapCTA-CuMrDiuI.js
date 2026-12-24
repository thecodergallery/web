var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './KeycapCTA.css';

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/**
 * KeycapCTA — a call-to-action section whose headline is spelled out in
 * chunky 3D keycaps. The keys ripple now and then, press when you click
 * them, and press along with your real keyboard. Type the word and the
 * Enter key lights up: press Enter to go. Sizes itself to its own width.
 * Dark or light theme, flat colours. Zero dependencies.
 */
export interface KeycapCTAProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Small label above the keys. */
  eyebrow?: string;
  /** Letters on the keys. Keys after a space use the accent colour. */
  word?: string;
  text?: string;
  /** Text on the Enter key button. */
  primaryLabel?: string;
  /** Where the Enter key goes. */
  primaryHref?: string;
  /** Press keys along with the real keyboard while the section is on screen. */
  keyboard?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function KeycapCTA({
  eyebrow = 'Ready when you are',
  word = 'SHIP IT', // the keys; a space starts the accent word
  text = 'Everything you need to launch this week. Free while you build, fair when you grow.',
  primaryLabel = 'Start building',
  primaryHref = '#',
  keyboard = true, // press along with the real keyboard while in view
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: KeycapCTAProps) {
  const chars = Array.from(String(word).toUpperCase());
  const letters = chars.filter((c) => c !== ' ');
  const firstSpace = chars.indexOf(' ');
  const units = letters.length + (chars.length - letters.length) * 0.6;

  const rootRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [down, setDown] = useState(() => new Set<number>());
  const [enter, setEnter] = useState(false);
  const [armed, setArmed] = useState(false);
  const [held, setHeld] = useState(false);
  const live = useRef({ chars, letters, armed, keyboard, held });
  useEffect(() => {
    live.current = { chars, letters, armed, keyboard, held };
  });

  const press = (i: number, on: boolean) =>
    setDown((s) => {
      if (s.has(i) === on) return s;
      const next = new Set(s);
      if (on) next.add(i);
      else next.delete(i);
      return next;
    });

  useEffect(() => {
    const root = rootRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let progress = 0;
    let touched = 0; // last time someone pressed a key
    if (!root) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    // now and then a ripple runs along the keys
    const wave = () => {
      if (!visible || still || live.current.held || performance.now() - touched < 6000) return;
      live.current.chars.forEach((c, i) => {
        if (c === ' ') return;
        timers.push(setTimeout(() => press(i, true), i * 85));
        timers.push(setTimeout(() => press(i, false), i * 85 + 150));
      });
    };
    const loop = setInterval(wave, 4200);
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
      if (visible) timers.push(setTimeout(wave, 500));
    });
    io.observe(root);

    const onDown = (e: KeyboardEvent) => {
      const { chars, letters, armed, keyboard } = live.current;
      if (!keyboard || !visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      touched = performance.now();
      // Enter belongs to a focused button or link; the typed word only offers it when nothing else has the focus.
      const free = e.target === document.body || (e.target instanceof Element && root.contains(e.target) && !e.target.closest('a, button'));
      if (e.key === 'Enter' && armed) {
        if (!free) return;
        setArmed(false);
        e.preventDefault();
        setEnter(true);
        timers.push(setTimeout(() => linkRef.current?.click(), 160));
        return;
      }
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      if (!k) return;
      // The gap between the words may be typed too, and must not scroll the page away.
      if (k === ' ') {
        if (progress > 0 && free) e.preventDefault();
        return;
      }
      chars.forEach((c, i) => c === k && press(i, true));
      progress = k === letters[progress] ? progress + 1 : k === letters[0] ? 1 : 0;
      if (progress >= letters.length) {
        progress = 0;
        setArmed(true);
        timers.push(setTimeout(() => setArmed(false), 8000));
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      live.current.chars.forEach((c, i) => c === k && press(i, false));
      if (e.key === 'Enter') setEnter(false);
    };
    const clear = () => {
      setDown(new Set<number>());
      setEnter(false);
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
      io.disconnect();
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, []);

  return (
    <section id={id} data-mech="keycap-cta"
      ref={rootRef}
      className={\`keycap-cta \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', position: 'relative', '--kc-accent': \`var(--cg-accent, \${accent})\`, '--kc-units': units } as CSSProperties}
    >
      <div className="keycap-cta__inner">
        {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="keycap-cta__eyebrow">{eyebrow}</span>}
        <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="keycap-cta__keys">
          <span className="keycap-cta__sr">{word}</span>
          {chars.map((c, i) =>
            c === ' ' ? (
              <i key={i} className="keycap-cta__space" aria-hidden="true" />
            ) : (
              <span data-m="keycap"
                key={i}
                className="keycap-cta__key"
                data-tone={firstSpace >= 0 && i > firstSpace ? 'accent' : undefined}
                data-down={down.has(i) || undefined}
                aria-hidden="true"
                onPointerDown={() => press(i, true)}
                onPointerUp={() => press(i, false)}
                onPointerLeave={() => press(i, false)}
              >
                {c}
              </span>
            ),
          )}
        </h2>
        {text && <p className="keycap-cta__text">{text}</p>}
        <a data-m="main" ref={linkRef} className="keycap-cta__enter" href={primaryHref} data-down={enter || undefined} data-armed={armed || undefined}>
          {primaryLabel}
          <span className="keycap-cta__return" aria-hidden="true">
            ↵
          </span>
        </a>
        {keyboard && (
          <p style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="keycap-cta__hint" aria-hidden="true">
            {armed ? 'Now press Enter' : \`or type \${letters.join(' ')} on your keyboard\`}
          </p>
        )}
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16 }} />}
    </section>
  );
}
`;export{e as default};