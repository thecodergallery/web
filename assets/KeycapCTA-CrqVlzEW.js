var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='keycap-cta'] {
  --m-a: var(--kc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='keycap-cta'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

const STYLES = \`[data-keycap-cta]{--kc-bg:var(--cg-bg, #0b0b0c);--kc-fg:var(--cg-fg, #f4f4f5);--kc-muted:var(--cg-muted, #a3a3ab);--kc-key:var(--cg-paper, #f4f4f5);--kc-key-text:var(--cg-ink, #101011)}
[data-keycap-cta][data-theme=light]{--kc-bg:var(--cg-bg, #f0f0ef);--kc-fg:var(--cg-fg, #101011);--kc-muted:var(--cg-muted, #57575c);--kc-key:#1b1b1f;--kc-key-text:var(--cg-paper, #f4f4f5)}
[data-kc-inner]{--kc-size:min(96px,calc((100cqi - 40px) / (var(--kc-units) * 1.18)));--kc-depth:calc(var(--kc-size) * 0.11)}
[data-kc-key]{--kc-c:var(--kc-key);box-shadow:0 var(--kc-depth) 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(0.3,1.5,0.5,1),box-shadow 90ms cubic-bezier(0.3,1.5,0.5,1)}
[data-kc-key][data-tone=accent]{--kc-c:var(--kc-accent);color:var(--cg-ink, #101011)}
[data-kc-key][data-down]{transform:translateY(calc(var(--kc-depth) - 1px));box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}
[data-kc-enter]{--kc-c:var(--kc-accent);box-shadow:0 7px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(0.3,1.5,0.5,1),box-shadow 90ms cubic-bezier(0.3,1.5,0.5,1)}
[data-kc-enter]:hover{transform:translateY(2px);box-shadow:0 5px 0 color-mix(in srgb,var(--kc-c) 66%,#000)}
[data-kc-enter]:active,[data-kc-enter][data-down]{transform:translateY(6px);box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}
[data-kc-enter][data-armed]{outline:2px solid var(--kc-accent);outline-offset:6px;animation:keycap-cta-ready 1.2s ease-in-out infinite}
[data-kc-enter]:focus-visible{outline:2px solid var(--kc-fg);outline-offset:6px}
@keyframes keycap-cta-ready{50%{outline-offset:10px}}
@media (hover:none){[data-kc-hint]{display:none}}
@container (max-width:520px){[data-kc-hint]{display:none}}
@media (prefers-reduced-motion:reduce){[data-kc-key],[data-kc-enter]{transition:none}[data-kc-enter][data-armed]{animation:none}}\`;

/**
 * KeycapCTA — a call-to-action section whose headline is spelled out in
 * chunky 3D keycaps. The keys ripple now and then, press when you click
 * them, and press along with your real keyboard. Type the word and the
 * Enter key lights up: press Enter to go. Sizes itself to its own width.
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
      data-keycap-cta="" className={\`bg-[var(--kc-bg)] text-[color:var(--kc-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', position: 'relative', '--kc-accent': \`var(--cg-accent, \${accent})\`, '--kc-units': units } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-kc-inner className="mx-auto flex max-w-[var(--cg-section-max,1240px)] flex-col items-center px-5 py-[clamp(72px,11cqi,140px)] text-center">
        {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="text-[13px] text-[color:var(--kc-muted)]">{eyebrow}</span>}
        <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-8 flex gap-[calc(var(--kc-size)*0.16)] pb-[var(--kc-depth)] text-[calc(var(--kc-size)*0.42)] font-semibold leading-none">
          <span className="sr-only">{word}</span>
          {chars.map((c, i) =>
            c === ' ' ? (
              <i key={i} className="w-[calc(var(--kc-size)*0.45)]" aria-hidden="true" />
            ) : (
              <span data-m="keycap"
                key={i}
                data-kc-key className="grid h-[var(--kc-size)] w-[var(--kc-size)] cursor-pointer touch-manipulation select-none place-items-center rounded-[calc(var(--kc-size)*0.2)] bg-[var(--kc-c)] text-[color:var(--kc-key-text)]"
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
        {text && <p className="mb-0 mt-9 max-w-[30em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--kc-muted)] [text-wrap:balance]">{text}</p>}
        <a data-m="main" ref={linkRef} data-kc-enter className="mt-9 inline-flex h-[58px] items-center gap-3.5 rounded-[16px] px-7 text-base font-semibold text-[var(--cg-ink,#101011)] no-underline bg-[var(--kc-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--kc-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--kc-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--kc-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--kc-accent),#000_48%)] active:[translate:0_3px]" href={primaryHref} data-down={enter || undefined} data-armed={armed || undefined}>
          {primaryLabel}
          <span className="text-[1.25em] opacity-70" aria-hidden="true">
            ↵
          </span>
        </a>
        {keyboard && (
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-kc-hint className="mb-0 mt-6 [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[13px] tracking-[0.08em] text-[color:var(--kc-muted)]" aria-hidden="true">
            {armed ? 'Now press Enter' : \`or type \${letters.join(' ')} on your keyboard\`}
          </p>
        )}
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16 }} />}
    <style>{mech}</style></section>
  );
}
`;export{e as default};